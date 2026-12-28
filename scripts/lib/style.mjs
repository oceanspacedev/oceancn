// Turns "cn-*" style hooks into Tailwind utilities. Works on plain text, so the
// same code handles .tsx, .vue, .svelte and .ts files.
import { twMerge } from 'cn'
import postcss from 'postcss'

const HOOK = /(?<![\w-])cn-[a-z0-9][\w-]*/g

// Hooks that carry behavior in the shadcn CLI instead of a look.
const SPECIAL = {
  'cn-rtl-flip': 'rtl:rotate-180',
  'cn-font-heading': '',
  'cn-menu-target': '',
  'cn-menu-translucent': '',
  'cn-logical-sides': '',
}

/** Unquote [class*='size-'] so the class is safe inside any kind of string literal. */
const unquote = (classes) => classes.replace(/\[class\*='([\w-]+)'\]/g, '[class*=$1]')

/** Reads `.cn-x { @apply ... }` rules into { 'cn-x': 'utilities' }. */
export function parseStyle(css) {
  const map = {}
  postcss.parse(css).walkRules((rule) => {
    const apply = rule.nodes
      .filter((node) => node.type === 'atrule' && node.name === 'apply')
      .map((node) => node.params.replace(/\s+/g, ' ').trim())
      .join(' ')
    if (!apply) return
    for (const selector of rule.selectors) {
      const hook = selector.match(HOOK)?.at(-1)
      if (hook) map[hook] = unquote(map[hook] ? `${map[hook]} ${apply}` : apply)
    }
  })
  return map
}

/** Expands one class string. Priority: shadcn fallback < markup classes < our style. */
export function expandClasses(value, { ours, fallback }) {
  const base = []
  const top = []
  const kept = unquote(value).replace(HOOK, (hook) => {
    if (hook in ours) top.push(ours[hook])
    else if (hook in SPECIAL) top.push(SPECIAL[hook])
    else if (hook in fallback) base.push(fallback[hook])
    // Many hooks have no style at all in shadcn. Those are simply dropped.
    return ''
  })
  return twMerge([...base, kept, ...top].join(' ').replace(/\s+/g, ' ').trim())
}

/** True when the single quote at `index` belongs to a [class*='...'] selector. */
const isSelectorQuote = (source, index) =>
  source[index] === "'" && (source.slice(index - 2, index) === '*=' || source[index + 1] === ']')

/** Finds the string literal that contains `index`. */
function literalAround(source, index) {
  let start = index - 1
  while (start >= 0 && (!/["'`]/.test(source[start]) || isSelectorQuote(source, start))) start--
  const quote = source[start]
  let end = index
  while (end < source.length && (source[end] !== quote || isSelectorQuote(source, end))) end++
  if (start < 0 || end >= source.length) {
    throw new Error(`No string literal around "${source.slice(index, index + 40)}"`)
  }
  return { start: start + 1, end, quote }
}

/** Removes shadcn-svelte's internal notes about differences with the React source. */
const dropNotes = (source) =>
  source
    .replace(/^[ \t]*\/\/ parity-ignore.*\r?\n/gm, '')
    .replace(/^[ \t]*<!-- parity-ignore[\s\S]*?-->\r?\n/gm, '')

/** Expands every style hook in a source file. */
export function applyStyle(original, styles) {
  const source = dropNotes(original)
  let out = ''
  let cursor = 0
  for (const match of source.matchAll(HOOK)) {
    if (match.index < cursor) continue
    const { start, end, quote } = literalAround(source, match.index)
    const value = source.slice(start, end)
    if (value.includes('${')) throw new Error(`Style hook inside an interpolated string: ${value}`)
    const expanded = expandClasses(value, styles)
    if (expanded.includes(quote)) throw new Error(`Expanded classes contain ${quote}: ${expanded}`)
    out += source.slice(cursor, start) + expanded
    cursor = end
  }
  out += source.slice(cursor)
  return out.replace(/\s+class(Name)?=""/g, '').replace(/\bcn\(\s*(?:""|'')\s*,\s*/g, 'cn(')
}
