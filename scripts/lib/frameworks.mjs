// What differs between the three frameworks: icons, import paths and file layout.
import path from 'node:path'

const PLACEHOLDER = /<IconPlaceholder\b([\s\S]*?)\/>/g
const LIBRARIES = /\s*\b(?:lucide|tabler|hugeicons|phosphor|remixicon)="[^"]*"/g
const PLACEHOLDER_IMPORT =
  /^[ \t]*import (?:\{ IconPlaceholder \}|IconPlaceholder) from ["'][^"']*["'];?\r?\n/gm

/** Replaces shadcn's icon placeholders with real Phosphor icons, as Kumo uses. */
function resolveIcons(source, toImport, toTag = (name) => name) {
  const used = new Set()
  const body = source.replace(PLACEHOLDER, (_, attributes) => {
    // Tabler's name tells a select's up/down arrows from a plain chevron. Kumo uses the up/down ones.
    const name = attributes.includes('tabler="IconSelector"') ? 'CaretUpDownIcon' : attributes.match(/\bphosphor="([^"]+)"/)?.[1]
    if (!name) throw new Error(`Icon placeholder without a Phosphor name: ${attributes}`)
    used.add(name)
    const rest = attributes.replace(LIBRARIES, '').replace(/\s+/g, ' ').trim()
    return `<${toTag(name)}${rest ? ` ${rest}` : ''} />`
  })
  let inserted = false
  const result = body.replace(PLACEHOLDER_IMPORT, (line) => {
    if (inserted) return ''
    inserted = true
    const indent = line.match(/^[ \t]*/)[0]
    return toImport([...used].sort())
      .map((statement) => `${indent}${statement}\n`)
      .join('')
  })
  if (used.size && !inserted) throw new Error('Icon placeholder used but never imported')
  return result
}

const IMPORT = /((?:\bfrom|\bimport)\s*\(?\s*)(["'])([^"'\n]+)\2/g

/** Every module specifier a file imports. */
export const importsOf = (source) => [...source.matchAll(IMPORT)].map((match) => match[3])

/** Rewrites imports of local modules. `print` turns { kind, name } into a path. */
export function rewriteImports(source, resolve, print) {
  return source.replace(IMPORT, (all, head, quote, specifier) => {
    const local = resolve(specifier)
    return local ? `${head}${quote}${print(local)}${quote}` : all
  })
}

const relativeTo = (file, target) => {
  const relative = path.posix.relative(path.posix.dirname(file), target)
  return relative.startsWith('.') ? relative : `./${relative}`
}

/** Builds a resolver for imports that start with `prefix`, such as "ui/button". */
const localModule = (prefix, utils) => (specifier) => {
  if (utils.includes(specifier)) return { kind: 'utils' }
  if (!specifier.startsWith(prefix)) return null
  const [kind, ...name] = specifier.slice(prefix.length).split('/')
  return ['ui', 'hooks', 'lib'].includes(kind) ? { kind, name: name.join('/') } : null
}

const phosphorVue = (name) => `Ph${name.replace(/Icon$/, '')}`

const reactModule = localModule('@/registry/bases/base/', ['cn'])
const aliasImport = (local) =>
  local.kind === 'utils' ? '@/lib/utils' : `@/registry/oceanui/${local.kind}/${local.name}`

export const frameworks = {
  react: {
    componentOf: (file) => file.split('/')[1].replace(/\.tsx?$/, ''),
    icons: (source) =>
      resolveIcons(source, (names) => [`import { ${names.join(', ')} } from "@phosphor-icons/react"`]),
    resolve: (specifier) =>
      specifier === '@/components/ui/tooltip' ? { kind: 'ui', name: 'tooltip' } : reactModule(specifier),
    packageImport: (file) => (local) =>
      relativeTo(file, local.kind === 'utils' ? 'lib/utils' : `${local.kind}/${local.name}`),
    registryImport: aliasImport,
    registryFile: (file) => ({ path: file }),
  },
  vue: {
    componentOf: (file) => file.split('/')[1],
    icons: (source) =>
      resolveIcons(
        source,
        (names) => [`import { ${names.map(phosphorVue).join(', ')} } from "@phosphor-icons/vue"`],
        phosphorVue,
      ),
    resolve: localModule('@/registry/bases/reka/', ['cn']),
    packageImport: (file) => (local) =>
      relativeTo(file, local.kind === 'utils' ? 'lib/utils' : `${local.kind}/${local.name}`),
    registryImport: aliasImport,
    registryFile: (file) => ({ path: file }),
  },
  svelte: {
    componentOf: (file) => file.split('/')[1],
    icons: (source) =>
      resolveIcons(source, (names) => names.map((name) => `import ${name} from "phosphor-svelte/lib/${name}";`)),
    resolve: localModule('$lib/registry/', ['$lib/utils.js', '$lib/utils']),
    packageImport: (file) => (local) =>
      relativeTo(file, local.kind === 'utils' ? 'lib/utils.js' : `${local.kind}/${local.name}`),
    registryImport: (local) =>
      local.kind === 'utils' ? '$UTILS$.js' : `$${local.kind.toUpperCase()}$/${local.name}`,
    registryFile: (file) => ({ target: file.split('/').slice(1).join('/') }),
  },
}
