import assert from 'node:assert/strict'
import { access, readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { test } from 'node:test'
import { build, checkParity, readRules } from './build.mjs'

const root = path.resolve(import.meta.dirname, '..')
const { output, index } = await build()
const { exclude } = JSON.parse(await readFile(path.join(root, 'oceancn.config.json'), 'utf8'))
const files = [...output]
const items = files.filter(([file]) => /^apps\/docs\/public\/r\/.*\.json$/.test(file)).map(([file, text]) => ({ file, ...JSON.parse(text) }))

test('React, Vue and Svelte ship exactly the same components', () => {
  const list = (name) => Object.keys(index[name]).sort()
  assert.ok(list('react').length >= 65)
  assert.deepEqual(list('vue'), list('react'))
  assert.deepEqual(list('svelte'), list('react'))
})

test('a component that one framework lacks stops the build', () => {
  const card = { card: {} }
  assert.throws(() => checkParity({ react: card, vue: { ...card, stepper: {} }, svelte: card }), /"stepper" is missing in react and svelte/)
  assert.doesNotThrow(() => checkParity({ react: card, vue: card, svelte: card }))
})

test('every shadcn component is in oceancn/ui, except the excluded ones', async () => {
  for (const framework of ['react', 'vue', 'svelte']) {
    const upstream = (await readdir(path.join(root, `upstream/${framework}/ui`))).map((name) => name.replace(/\.tsx$/, ''))
    assert.ok(upstream.length > 50, `${framework}: upstream looks empty`)
    assert.deepEqual(upstream.filter((component) => !index[framework][component] && !exclude.includes(component)), [], framework)
    assert.deepEqual(exclude.filter((component) => index[framework][component]), [], framework)
  }
})

test('no shadcn placeholders are left in the output', () => {
  const left = files.filter(([, text]) => /(?<![\w-])cn-[a-z]|IconPlaceholder|parity-ignore/.test(text))
  assert.deepEqual(left.map(([file]) => file), [])
})

test('registry items only depend on items that exist', () => {
  const known = new Set(items.map((item) => item.file.replace('apps/docs/public/r/', '')))
  for (const item of items) {
    for (const dependency of item.registryDependencies ?? []) {
      assert.ok(known.has(dependency.split('/r/').at(-1)), `${item.file} needs ${dependency}`)
    }
  }
})

test('icon packages carry a version, or shadcn-vue swaps them for another library', () => {
  const bare = items.flatMap((item) => (item.dependencies ?? []).filter((name) => /phosphor[\w/-]*$/.test(name)))
  assert.deepEqual(bare, [])
})

test('every component has a page in the style guide', async () => {
  const documented = await readFile(path.join(root, 'apps/docs/src/data/components.ts'), 'utf8')
  const slugs = new Set([...documented.matchAll(/slug: "([\w-]+)"/g)].map((match) => match[1]))
  assert.deepEqual(Object.keys(index.react).filter((component) => !slugs.has(component)), [])
})

test('every demo exists in all three frameworks', async () => {
  const previews = files.filter(([file]) => file.includes('/previews/') && !file.includes('--')) // examples are generated for all three
  const extensions = { react: 'tsx', vue: 'vue', svelte: 'svelte' }
  await Promise.all(previews.flatMap(([file, text]) => {
    const slug = path.basename(file, '.astro')
    return Object.entries(extensions)
      .map(([, extension]) => {
        assert.ok(text.includes(`${slug}.${extension}`), `${slug}: preview lacks ${extension}`)
        return access(path.join(root, `apps/docs/src/demos/${slug}.${extension}`))
      })
  }))
})

test('variants and sizes in the API tables work in all three frameworks', async () => {
  const api = JSON.parse(output.get('apps/docs/src/generated/api.json'))
  for (const [name, { props }] of Object.entries(api)) {
    for (const prop of props.filter(({ type }) => type.includes('"'))) {
      const values = [...prop.type.matchAll(/"([\w-]+)"/g)].map((match) => match[1]).filter((value) => value !== 'default')
      for (const framework of ['vue', 'svelte']) {
        const code = files.filter(([file]) => file.startsWith(`packages/${framework}/src/ui/${name}/`)).map(([, text]) => text).join('\n')
        const absent = values.filter((value) => !new RegExp(`(?<![\\w-])${value}(?![\\w-])`).test(code))
        assert.deepEqual(absent, [], `${framework}: ${prop.part} ${prop.name}`)
      }
    }
  }
})

test('the code block brings its syntax highlighter', () => {
  const blocks = items.filter((item) => item.name === 'code-block')
  assert.equal(blocks.length, 3)
  for (const block of blocks) {
    assert.ok(block.dependencies.some((name) => name.startsWith('shiki')), `${block.file} lacks shiki`)
    assert.ok(block.files.some((file) => /highlight/i.test(file.target ?? file.path)), `${block.file} lacks the highlighter`)
  }
})

test('a link styled as a button or badge keeps its border', () => {
  for (const name of ['button', 'badge']) {
    const [, base, variants] = output.get(`packages/react/src/ui/${name}.tsx`).match(/cva\(\s*"([^"]+)",\s*\{([\s\S]+?)defaultVariants/)
    assert.doesNotMatch(base, /(?<![\w:-])border-(?:transparent|\[|border)/, `${name}: the base sets a border color, which can win from the variant`)
    assert.match(variants, /outline: "[^"]*border-(?:border|fill)/)
  }
})

test('the shadcn CLIs can copy the motion rules', async () => {
  const theme = JSON.parse(output.get('apps/docs/public/r/react/theme.json'))
  assert.equal(theme.cssVars.theme['ease-smooth'], 'cubic-bezier(0.22, 1, 0.36, 1)')
  // They turn "&::before" inside "@supports (x: y)" into "@supports (x::before: y)", and the other way round they empty it.
  for (const [name, rule] of Object.entries(theme.css).filter(([name]) => name.startsWith('@utility'))) {
    for (const [selector, inner] of Object.entries(rule).filter(([, inner]) => typeof inner === 'object')) {
      assert.match(selector, /^&/, `${name} has an at-rule inside: ${selector}`)
      assert.ok(Object.values(inner).every((value) => typeof value === 'string'), `${name} nests twice: ${selector}`)
    }
  }
  assert.deepEqual(readRules('@theme inline { --a: 1; @keyframes k { to { top: 0 } } }\n@utility u { left: 1px !important; }'), {
    '@keyframes k': { to: { top: '0' } },
    '@utility u': { left: '1px !important' },
  })
})
