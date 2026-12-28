import assert from 'node:assert/strict'
import { access, readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { test } from 'node:test'
import { build } from './build.mjs'

const root = path.resolve(import.meta.dirname, '..')
const { output, index, frameworkOnly } = await build()
const files = [...output]
const items = files.filter(([file]) => file.startsWith('apps/docs/public/r/')).map(([file, text]) => ({ file, ...JSON.parse(text) }))

test('all three frameworks ship the same components, except those listed in frameworkOnly', () => {
  const shared = (name) => Object.keys(index[name]).filter((component) => !frameworkOnly[component]).sort()
  assert.deepEqual(shared('vue'), shared('react'))
  assert.deepEqual(shared('svelte'), shared('react'))
})

test('every shadcn component is in Ocean UI', async () => {
  for (const framework of ['react', 'vue', 'svelte']) {
    const upstream = (await readdir(path.join(root, `upstream/${framework}/ui`))).map((name) => name.replace(/\.tsx$/, ''))
    assert.ok(upstream.length > 50, `${framework}: upstream looks empty`)
    assert.deepEqual(upstream.filter((component) => !index[framework][component]), [], framework)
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
  const components = new Set(['react', 'vue', 'svelte'].flatMap((name) => Object.keys(index[name])))
  assert.deepEqual([...components].filter((component) => !slugs.has(component)), [])
})

test('every demo exists in each framework that has the component', async () => {
  const previews = files.filter(([file]) => file.includes('/previews/'))
  const extensions = { react: 'tsx', vue: 'vue', svelte: 'svelte' }
  await Promise.all(previews.flatMap(([file, text]) => {
    const slug = path.basename(file, '.astro')
    return Object.entries(extensions)
      .filter(([name]) => frameworkOnly[slug]?.includes(name) ?? true)
      .map(([, extension]) => {
        assert.ok(text.includes(`${slug}.${extension}`), `${slug}: preview lacks ${extension}`)
        return access(path.join(root, `apps/docs/src/demos/${slug}.${extension}`))
      })
  }))
})

test('the code block brings its syntax highlighter', () => {
  const blocks = items.filter((item) => item.name === 'code-block')
  assert.equal(blocks.length, 3)
  for (const block of blocks) {
    assert.ok(block.dependencies.some((name) => name.startsWith('shiki')), `${block.file} lacks shiki`)
    assert.ok(block.files.some((file) => /highlight/i.test(file.target ?? file.path)), `${block.file} lacks the highlighter`)
  }
})
