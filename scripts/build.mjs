// Compiles one style (packages/styles) into three component libraries and three
// shadcn registries.
//
//   pnpm build:style    write the generated files
//   pnpm check:style    fail if the generated files are out of date (for CI)
//
// Input:   upstream/                    shadcn sources, from `pnpm sync`
//          packages/styles/*.css        tokens and component styles, by hand
// Output:  packages/{react,vue,svelte}/src/{ui,hooks,lib}
//          packages/styles/base.css
//          apps/docs/public/r/          registry JSON for the shadcn CLIs
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import postcss from 'postcss'
import { frameworks, importsOf, rewriteImports } from './lib/frameworks.mjs'
import { applyStyle, parseStyle } from './lib/style.mjs'

const root = path.resolve(import.meta.dirname, '..')
const MANIFEST = 'oceanui.generated.json'
const PROVIDED = new Set(['react', 'react-dom', 'vue', 'svelte'])

const read = (file) => readFile(path.join(root, file), 'utf8')
const json = (value) => `${JSON.stringify(value, null, 2)}\n`

async function readTree(directory) {
  const entries = await readdir(path.join(root, directory), { recursive: true, withFileTypes: true })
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

/** Finds the source file behind a local import, whatever extension it omits. */
function findFile(sources, { kind, name }) {
  const wanted = `${kind}/${name.replace(/\.js$/, '')}`
  const candidates = [name && `${kind}/${name}`, wanted, `${wanted}.ts`, `${wanted}.tsx`, `${wanted}/index.ts`]
  return candidates.find((file) => sources.has(file))
}

/** Compiles one framework into { file: source } maps plus registry metadata. */
export function compile(framework, sources, { styles, patches, exclude }) {
  const adapter = frameworks[framework]
  const applicable = patches.filter((patch) => !patch.frameworks || patch.frameworks.includes(framework))
  const patched = new Set()
  const styled = new Map()

  for (const [file, original] of sources) {
    let source = original
    if (file.startsWith('ui/')) {
      const component = adapter.componentOf(file)
      if (exclude.includes(component)) continue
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
    const queue = [file]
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

/** shadcn's shared variants, with accordion heights for all three primitives. */
function baseCss(upstream) {
  const height =
    'var(--accordion-panel-height, var(--reka-accordion-content-height, var(--bits-accordion-content-height, auto)))'
  const pattern = /var\(\s*--radix-accordion-content-height,\s*var\(--accordion-panel-height, auto\)\s*\)/g
  if (!pattern.test(upstream)) throw new Error('upstream/react/tailwind.css changed: accordion keyframes not found')
  return `/* Generated from upstream/react/tailwind.css. Do not edit. */\n${upstream.replace(pattern, height)}`
}

function preview(slug) {
  const pane = (id, label, tag) => `  <div data-for="${id}" data-preview class="grid min-w-0 content-start gap-4 p-6">
    <p data-for-label class="text-muted-foreground text-[13px] font-medium">${label}</p>
    <div class="flex min-h-32 items-center justify-center"><${tag} client:visible /></div>
  </div>`
  return `---
// Generated by scripts/build.mjs. Do not edit.
import ReactDemo from "../../demos/${slug}.tsx"
import SvelteDemo from "../../demos/${slug}.svelte"
import VueDemo from "../../demos/${slug}.vue"
---

<div>
${pane('react', 'React', 'ReactDemo')}
${pane('vue', 'Vue', 'VueDemo')}
${pane('svelte', 'Svelte', 'SvelteDemo')}
</div>
`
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

export async function build() {
  const config = JSON.parse(await read('oceanui.config.json'))
  const registryUrl = (process.env.OCEANUI_REGISTRY_URL ?? config.registryUrl).replace(/\/$/, '')
  const [tokens, ours, fallback, tailwind, patches] = await Promise.all([
    read('packages/styles/tokens.css'),
    read('packages/styles/components.css').then(parseStyle),
    read('upstream/react/style-nova.css').then(parseStyle),
    read('upstream/react/tailwind.css'),
    read('packages/styles/patches.json').then(JSON.parse),
  ])
  const styles = { ours, fallback }
  const names = Object.keys(frameworks)
  const versions = await Promise.all(names.map((name) => read(`packages/${name}/package.json`).then((text) => JSON.parse(text).dependencies)))
  const trees = await Promise.all(names.map((framework) => readTree(`upstream/${framework}`)))

  // Only ship components that exist in all three frameworks.
  const available = names.map(
    (framework, i) =>
      new Set([...trees[i].keys()].filter((f) => f.startsWith('ui/')).map(frameworks[framework].componentOf)),
  )
  const everywhere = [...available[0]].filter((name) => available.every((set) => set.has(name)))
  const skipped = [...new Set(available.flatMap((set) => [...set]))].filter((name) => !everywhere.includes(name))
  const exclude = [...config.exclude, ...skipped]

  const output = new Map([['packages/styles/base.css', baseCss(tailwind)]])
  const index = {}
  names.forEach((framework, i) => {
    const adapter = frameworks[framework]
    const result = compile(framework, trees[i], { styles, patches, exclude })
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
      title: 'Ocean UI theme',
      dependencies: ['@fontsource-variable/inter'],
      css: { '@import "@fontsource-variable/inter"': {} },
      cssVars: readTokens(tokens),
    }
    for (const item of [theme, ...items]) output.set(`${registry}/${item.name}.json`, json(item))
    index[framework] = Object.fromEntries(
      items.map((item) => [item.name, { dependencies: item.dependencies, files: item.files.length }]),
    )
  })
  // Astro only hydrates components it can see in a static import, so write one per demo.
  const demos = (await readdir(path.join(root, 'apps/docs/src/demos'))).filter((file) => file.endsWith('.tsx'))
  for (const slug of demos.map((file) => file.replace('.tsx', ''))) output.set(`apps/docs/src/generated/previews/${slug}.astro`, preview(slug))
  output.set('apps/docs/src/generated/registry.json', json({ registryUrl, frameworks: index }))

  const usage = names.map((_, i) => [...trees[i].values()].join('\n'))
  const uses = (source, hook) => new RegExp(`(?<![\\w-])${hook}(?![\\w-])`).test(source)
  const partial = Object.keys(ours)
    .map((hook) => ({ hook, missing: names.filter((_, i) => !uses(usage[i], hook)) }))
    .filter(({ missing }) => missing.length)
  return { output, index, skipped, partial }
}

async function main() {
  const { output, index, skipped, partial } = await build()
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
  await writeFile(path.join(root, MANIFEST), json([...output.keys()].sort()))

  for (const [framework, components] of Object.entries(index)) {
    console.log(`${framework.padEnd(7)} ${Object.keys(components).length} components`)
  }
  if (skipped.length) console.log(`Not in all three frameworks, skipped: ${skipped.join(', ')}`)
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
