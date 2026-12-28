// Compiles one style (packages/styles) into three component libraries and three
// shadcn registries.
//
//   pnpm build:style    write the generated files
//   pnpm check:style    fail if the generated files are out of date (for CI)
//
// Input:   upstream/                    shadcn sources, from `pnpm sync`
//          components/                  components shadcn lacks in a framework, by hand
//          packages/styles/*.css        tokens and component styles, by hand
//          apps/docs/src/examples/*.md  examples for the style guide, written once for all three
//          skills/oceancn/SKILL.md      the guide for AI tools, by hand except for the list of components
// Output:  packages/{react,vue,svelte}/src/{ui,hooks,lib}
//          packages/styles/base.css
//          apps/docs/public/r/          registry JSON for the shadcn CLIs
//          apps/docs/src/generated/     previews, examples and API tables for the style guide
//          apps/docs/public/llms.txt    the guide for AI tools that only know the site
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import postcss from 'postcss'
import { meanings, primitiveOf, stateOf } from '../apps/docs/src/data/api.ts'
import { documented, groups } from '../apps/docs/src/data/components.ts'
import { exportsOf, propsOf } from './lib/api.mjs'
import { parseExamples, writeExample } from './lib/examples.mjs'
import { frameworks, importsOf, rewriteImports } from './lib/frameworks.mjs'
import { componentGuide, fillSkill, llms } from './lib/guide.mjs'
import { applyStyle, parseStyle } from './lib/style.mjs'

const root = path.resolve(import.meta.dirname, '..')
const MANIFEST = 'oceancn.generated.json'
const PROVIDED = new Set(['react', 'react-dom', 'vue', 'svelte'])
/** Hooks people use together with a component, although the component itself does not import them. */
const COMPANIONS = { 'code-block': ['use-highlighted-code'] }

const read = (file) => readFile(path.join(root, file), 'utf8')
const json = (value) => `${JSON.stringify(value, null, 2)}\n`

async function readTree(directory) {
  const entries = await readdir(path.join(root, directory), { recursive: true, withFileTypes: true }).catch((error) => {
    if (error.code === 'ENOENT') return []
    throw error
  })
  const files = entries.filter((entry) => entry.isFile() && /\.(tsx?|vue|svelte)$/.test(entry.name))
  const base = path.join(root, directory)
  const pairs = await Promise.all(
    files.map(async (entry) => {
      const full = path.join(entry.parentPath, entry.name)
      return [path.relative(base, full).split(path.sep).join('/'), await readFile(full, 'utf8')]
    }),
  )
  return new Map(pairs.sort(([a], [b]) => a.localeCompare(b)))
}

const packageName = (specifier) =>
  specifier
    .split('/')
    .slice(0, specifier.startsWith('@') ? 2 : 1)
    .join('/')

/**
 * shadcn's sources plus our own. A component comes from one of the two, never a mix: ours is used where
 * oceancn.config.json says it replaces shadcn's.
 */
async function readSources(framework, { exclude, replace }) {
  const [upstream, ours] = await Promise.all([readTree(`upstream/${framework}`), readTree(`components/${framework}`)])
  const { componentOf } = frameworks[framework]
  const componentIn = (file) => (file.startsWith('ui/') ? componentOf(file) : undefined)
  const own = new Set([...ours.keys()].map(componentIn))
  const replaced = new Set(replace[framework])
  for (const [file] of upstream) {
    const name = componentIn(file)
    if (name && own.has(name) && !replaced.has(name)) {
      throw new Error(`${framework}: "${name}" is now in upstream/ too. Remove one of the two, or list it under replace in oceancn.config.json.`)
    }
    if (exclude.includes(name) || replaced.has(name)) upstream.delete(file)
  }
  return new Map([...upstream, ...ours])
}

/** Finds the source file behind a local import, whatever extension it omits. */
function findFile(sources, { kind, name }) {
  const wanted = `${kind}/${name.replace(/\.js$/, '')}`
  const candidates = [name && `${kind}/${name}`, wanted, `${wanted}.ts`, `${wanted}.tsx`, `${wanted}.svelte.ts`, `${wanted}/index.ts`]
  return candidates.find((file) => sources.has(file))
}

/** Compiles one framework into { file: source } maps plus registry metadata. */
export function compile(framework, sources, { styles, patches }) {
  const adapter = frameworks[framework]
  const applicable = patches.filter((patch) => !patch.frameworks || patch.frameworks.includes(framework))
  const patched = new Set()
  const styled = new Map()

  for (const [file, original] of sources) {
    let source = original
    if (file.startsWith('ui/')) {
      const component = adapter.componentOf(file)
      for (const patch of applicable.filter((patch) => patch.component === component)) {
        if (!source.includes(patch.find)) continue
        source = source.replaceAll(patch.find, patch.replace)
        patched.add(patch)
      }
    }
    try {
      styled.set(file, applyStyle(adapter.icons(source), styles))
    } catch (error) {
      throw new Error(`${framework}/${file}: ${error.message}`, { cause: error })
    }
  }

  for (const patch of applicable) {
    if (!patched.has(patch)) {
      throw new Error(`${framework}: patch for "${patch.component}" no longer matches: ${patch.find.slice(0, 60)}…`)
    }
  }

  const known = new Set([...styled.keys()].filter((f) => f.startsWith('ui/')).map(adapter.componentOf))
  const components = new Map()
  const shared = new Set(['lib/utils.ts'])
  for (const file of styled.keys()) {
    if (!file.startsWith('ui/')) continue
    const name = adapter.componentOf(file)
    if (!components.has(name)) components.set(name, { files: [], packages: new Set(), components: new Set() })
    const component = components.get(name)
    const companions = (COMPANIONS[name] ?? []).map((hook) => findFile(sources, { kind: 'hooks', name: hook })).filter(Boolean)
    companions.forEach((companion) => shared.add(companion))
    const queue = [file, ...companions]
    while (queue.length) {
      const current = queue.pop()
      if (component.files.includes(current)) continue
      component.files.push(current)
      for (const specifier of importsOf(styled.get(current))) {
        const local = adapter.resolve(specifier)
        if (local?.kind === 'utils') continue
        if (local?.kind === 'ui') {
          const dependency = adapter.componentOf(`ui/${local.name}`)
          if (dependency !== name) component.components.add(dependency)
        } else if (local) {
          const target = findFile(sources, local)
          if (!target) throw new Error(`${framework}/${current}: cannot find ${specifier}`)
          shared.add(target)
          queue.push(target)
        } else if (specifier.startsWith('.')) {
          const dependency = adapter.componentOf(path.posix.join(path.posix.dirname(current), specifier))
          if (current.startsWith('ui/') && dependency !== name && known.has(dependency)) {
            component.components.add(dependency)
          }
        } else if (!PROVIDED.has(packageName(specifier))) {
          component.packages.add(packageName(specifier))
        }
      }
    }
  }

  // lib/utils re-exports from the "cn" package itself, so its imports stay as they are.
  const emit = (file, print) =>
    file === 'lib/utils.ts' ? styled.get(file) : rewriteImports(styled.get(file), adapter.resolve, print)
  return {
    components,
    packageFile: (file) => emit(file, adapter.packageImport(file)),
    registryFile: (file) => emit(file, adapter.registryImport),
    packageFiles: [...styled.keys()].filter((file) => file.startsWith('ui/') || shared.has(file)),
  }
}

/** Reads tokens.css into the cssVars shape that the shadcn CLIs expect. */
export function readTokens(css) {
  const vars = { theme: {}, light: {}, dark: {} }
  const collect = (node, target) =>
    node.walkDecls(/^--/, (decl) => {
      target[decl.prop.slice(2)] = decl.value.replace(/\s+/g, ' ')
    })
  for (const node of postcss.parse(css).nodes) {
    if (node.type === 'rule' && node.selector === ':root') collect(node, vars.light)
    if (node.type === 'rule' && node.selector === '.dark') collect(node, vars.dark)
    if (node.type === 'atrule' && node.name === 'theme') collect(node, vars.theme)
  }
  return vars
}

/** Reads motion.css into the nested "css" shape that the shadcn CLIs expect. Its variables go to readTokens. */
export function readRules(css) {
  const convert = (nodes) =>
    Object.fromEntries(
      nodes
        .filter((node) => node.type !== 'comment')
        .map((node) => {
          const text = (value) => value.replace(/\s+/g, ' ')
          if (node.type === 'decl') return [node.prop, text(node.value) + (node.important ? ' !important' : '')]
          return [node.type === 'rule' ? text(node.selector) : `@${node.name} ${text(node.params)}`, convert(node.nodes)]
        }),
    )
  // The CLIs put keyframes in the theme themselves.
  const nodes = postcss.parse(css).nodes.flatMap((node) => (node.name === 'theme' ? node.nodes.filter(({ name }) => name === 'keyframes') : [node]))
  return convert(nodes)
}

/** shadcn's shared variants, with accordion heights for all three primitives. */
function baseCss(upstream) {
  const height =
    'var(--accordion-panel-height, var(--reka-accordion-content-height, var(--bits-accordion-content-height, auto)))'
  const pattern = /var\(\s*--radix-accordion-content-height,\s*var\(--accordion-panel-height, auto\)\s*\)/g
  if (!pattern.test(upstream)) throw new Error('upstream/react/tailwind.css changed: accordion keyframes not found')
  // cmdk writes data-selected="true" and Bits UI writes it without a value. shadcn matches only the first.
  const selected = '&:where([data-selected="true"])'
  if (!upstream.includes(selected)) throw new Error('upstream/react/tailwind.css changed: data-selected variant not found')
  const css = upstream.replace(pattern, height).replace(selected, '&:where([data-selected]:not([data-selected="false"]))')
  return `/* Generated from upstream/react/tailwind.css. Do not edit. */\n${css}`
}

const EXTENSIONS = { react: 'tsx', vue: 'vue', svelte: 'svelte' }

/** One pane per framework. Astro only hydrates components it can see in a static import, so each preview is a file. */
function preview(source) {
  const panes = Object.entries(EXTENSIONS).map(([id, extension]) => {
    const label = id[0].toUpperCase() + id.slice(1)
    return { id, label, tag: `${label}Demo`, extension }
  })
  const pane = ({ id, label, tag }) => `  <div data-for="${id}" data-preview class="grid min-w-0 grid-cols-1 content-start gap-4 p-6">
    <p data-for-label class="text-muted-foreground text-[13px] font-medium">${label}</p>
    <div class="flex min-h-32 items-center justify-center"><${tag} client:visible /></div>
  </div>`
  return `---
// Generated by scripts/build.mjs. Do not edit.
${panes.map(({ tag, extension }) => `import ${tag} from "${source}.${extension}"`).join('\n')}
---

<div>
${panes.map(pane).join('\n')}
</div>
`
}

/** Which parts and props a component has in every framework. */
function describe(name, trees) {
  const { react, vue, svelte } = trees
  const all = (tree) => [...tree].filter(([file]) => file.startsWith(`ui/${name}/`)).map(([, source]) => source).join('\n')
  const source = react.get(`ui/${name}.tsx`)
  const others = [vue, svelte].map((tree) => ({ names: exportsOf(tree.get(`ui/${name}/index.ts`)), source: all(tree) }))
  return {
    parts: exportsOf(source).filter((part) => /^[A-Z]/.test(part) && others.every(({ names }) => names.includes(part))),
    props: propsOf(source)
      .filter(({ name, type }) => !['className', 'type'].includes(name) && /^("[\w-]+"( \| "[\w-]+")*|boolean|number|string)$/.test(type))
      .filter((prop) => others.every(({ source }) => new RegExp(`\\b${prop.name}\\b`).test(source))),
  }
}

/**
 * What the shadcn CLIs should install. Usually the bare name, so projects keep the version they have. Two exceptions:
 * exact versions (vaul-svelte only supports Svelte 5 in a prerelease), and icon packages, because shadcn-vue
 * replaces those with the project's own icon library unless they carry a version.
 */
function installSpec(name, versions) {
  const version = versions[name]
  if (!version) throw new Error(`${name} is used by a component but missing from its package.json`)
  return /^\d/.test(version) || name.includes('phosphor') ? `${name}@${version}` : name
}

/**
 * Every component ships in all three frameworks. When shadcn adds one to some of them, or drops one, the build
 * stops until the component exists everywhere (write it in components/) or nowhere (exclude it).
 */
export function checkParity(index) {
  const names = Object.keys(index)
  for (const component of new Set(names.flatMap((name) => Object.keys(index[name])))) {
    const missing = names.filter((name) => !index[name][component])
    if (missing.length) {
      throw new Error(
        `"${component}" is missing in ${missing.join(' and ')}. Add it to components/, or list it under exclude in oceancn.config.json.`,
      )
    }
  }
}

export async function build() {
  const config = JSON.parse(await read('oceancn.config.json'))
  const registryUrl = (process.env.OCEANCN_REGISTRY_URL ?? config.registryUrl).replace(/\/$/, '')
  const [tokens, motion, ours, fallback, tailwind, patches] = await Promise.all([
    read('packages/styles/tokens.css'),
    read('packages/styles/motion.css'),
    read('packages/styles/components.css').then(parseStyle),
    read('upstream/react/style-nova.css').then(parseStyle),
    read('upstream/react/tailwind.css'),
    read('packages/styles/patches.json').then(JSON.parse),
  ])
  const styles = { ours, fallback }
  const names = Object.keys(frameworks)
  const versions = await Promise.all(names.map((name) => read(`packages/${name}/package.json`).then((text) => JSON.parse(text).dependencies)))
  const trees = await Promise.all(names.map((name) => readSources(name, config)))

  const output = new Map([['packages/styles/base.css', baseCss(tailwind)]])
  const index = {}
  names.forEach((framework, i) => {
    const adapter = frameworks[framework]
    const result = compile(framework, trees[i], { styles, patches })
    for (const file of result.packageFiles) output.set(`packages/${framework}/src/${file}`, result.packageFile(file))

    const registry = `apps/docs/public/r/${framework}`
    const schema = framework === 'svelte' ? 'https://shadcn-svelte.com/schema/registry-item.json' : 'https://ui.shadcn.com/schema/registry-item.json'
    const items = [...result.components].map(([name, component]) => ({
      $schema: schema,
      name,
      type: 'registry:ui',
      title: name.replace(/(^|-)(\w)/g, (_, dash, letter) => (dash ? ' ' : '') + letter.toUpperCase()),
      dependencies: [...component.packages].sort().map((name) => installSpec(name, versions[i])),
      registryDependencies: [...component.components].sort().map((dep) => `${registryUrl}/${framework}/${dep}.json`),
      files: component.files.map((file) => ({
        ...adapter.registryFile(file),
        type: { ui: 'registry:ui', hooks: 'registry:hook', lib: 'registry:lib' }[file.split('/')[0]],
        content: result.registryFile(file),
      })),
    }))
    const theme = {
      $schema: schema,
      name: 'theme',
      type: 'registry:theme',
      title: 'oceancn/ui theme',
      dependencies: ['@fontsource-variable/inter'],
      css: { '@import "@fontsource-variable/inter"': {}, ...readRules(motion) },
      cssVars: readTokens(`${tokens}\n${motion}`),
    }
    for (const item of [theme, ...items]) output.set(`${registry}/${item.name}.json`, json(item))
    index[framework] = Object.fromEntries(
      items.map((item) => [item.name, { dependencies: item.dependencies, files: item.files.length }]),
    )
  })
  checkParity(index)

  const components = Object.keys(index.react).sort()
  const generated = 'apps/docs/src/generated'
  const slugs = async (folder) => new Set((await readdir(path.join(root, 'apps/docs/src', folder))).map((file) => file.replace(/\.\w+$/, '')))
  for (const slug of await slugs('demos')) output.set(`${generated}/previews/${slug}.astro`, preview(`../../demos/${slug}`))

  const examples = {}
  for (const slug of [...(await slugs('examples'))].sort()) {
    const parsed = parseExamples(await read(`apps/docs/src/examples/${slug}.md`))
    examples[slug] = parsed.map(({ id, title, text }) => ({ id: `${slug}--${id}`, title, text }))
    for (const { id, title, markup } of parsed) {
      output.set(`${generated}/previews/${slug}--${id}.astro`, preview(`../examples/${slug}--${id}`))
      for (const [framework, extension] of Object.entries(EXTENSIONS)) {
        try {
          output.set(`${generated}/examples/${slug}--${id}.${extension}`, writeExample(markup, framework, components))
        } catch (error) {
          throw new Error(`examples/${slug}.md, "${title}": ${error.message}`, { cause: error })
        }
      }
    }
  }
  output.set(`${generated}/examples.json`, json(examples))

  const byName = Object.fromEntries(names.map((name, i) => [name, trees[i]]))
  const api = Object.fromEntries(components.map((name) => [name, describe(name, byName)]))
  output.set(`${generated}/api.json`, json(api))
  output.set('apps/docs/public/r/index.json', json(components)) // for cli/oceancn.mjs

  // What AI tools read. `oceancn docs` and `oceancn ai` fetch it from the registry.
  for (const entry of documented) {
    for (const [framework, extension] of Object.entries(EXTENSIONS)) {
      const guide = componentGuide({
        entry,
        framework,
        demo: await read(`apps/docs/src/demos/${entry.slug}.${extension}`),
        examples: (examples[entry.slug] ?? []).map((example) => ({ ...example, source: output.get(`${generated}/examples/${example.id}.${extension}`) })),
        api: api[entry.slug],
        state: stateOf(entry.slug),
        primitive: primitiveOf({ id: framework }, entry.slug),
        meanings,
      })
      output.set(`apps/docs/public/r/${framework}/docs/${entry.slug}.md`, guide)
    }
  }
  const skill = fillSkill(await read('skills/oceancn/SKILL.md'), groups)
  output.set('skills/oceancn/SKILL.md', skill)
  output.set('apps/docs/public/r/skill.md', skill)
  output.set('apps/docs/public/llms.txt', llms(skill, registryUrl))

  const usage = names.map((name, i) => {
    const patched = patches.filter((patch) => !patch.frameworks || patch.frameworks.includes(name))
    return [...trees[i].values(), ...patched.map((patch) => patch.replace)].join('\n')
  })
  const uses = (source, hook) => new RegExp(`(?<![\\w-])${hook}(?![\\w-])`).test(source)
  const partial = Object.keys(ours)
    .map((hook) => ({ hook, missing: names.filter((_, i) => !uses(usage[i], hook)) }))
    .filter(({ missing }) => missing.length)
  return { output, index, partial }
}

async function main() {
  const { output, index, partial } = await build()
  const dead = partial.filter(({ missing }) => missing.length === 3)
  if (dead.length) throw new Error(`components.css styles unknown hooks: ${dead.map((d) => d.hook).join(', ')}`)

  if (process.argv.includes('--check')) {
    const stale = []
    for (const [file, content] of output) if ((await read(file).catch(() => null)) !== content) stale.push(file)
    if (stale.length) {
      console.error(`${stale.length} generated files are out of date. Run \`pnpm build:style\`.\n${stale.slice(0, 10).join('\n')}`)
      process.exit(1)
    }
    console.log(`${output.size} generated files are up to date.`)
    return
  }

  // Only files that an earlier build wrote are ever removed.
  const previous = JSON.parse(await read(MANIFEST).catch(() => '[]'))
  await Promise.all(previous.filter((file) => !output.has(file)).map((file) => rm(path.join(root, file), { force: true })))
  await Promise.all(
    [...output].map(async ([file, content]) => {
      if ((await read(file).catch(() => null)) === content) return // keeps the dev server from reloading everything
      await mkdir(path.dirname(path.join(root, file)), { recursive: true })
      await writeFile(path.join(root, file), content)
    }),
  )
  const removable = [...output.keys()].filter((file) => !file.startsWith('skills/')) // the skill is mostly written by hand
  await writeFile(path.join(root, MANIFEST), json(removable.sort()))

  for (const [framework, components] of Object.entries(index)) {
    console.log(`${framework.padEnd(7)} ${Object.keys(components).length} components`)
  }
  if (partial.length) {
    console.log('Hooks that some frameworks do not use:')
    for (const { hook, missing } of partial) console.log(`  ${hook.padEnd(38)} not in ${missing.join(', ')}`)
  }
}

if (process.argv[1] === import.meta.filename) {
  await main().catch((error) => {
    console.error(`Build failed: ${error.message.replace('<css input>', 'line')}`)
    process.exitCode = 1
  })
}
