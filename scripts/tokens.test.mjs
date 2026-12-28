import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { test } from 'node:test'
import postcss from 'postcss'

const root = path.resolve(import.meta.dirname, '..')
const css = postcss.parse(await readFile(path.join(root, 'packages/styles/tokens.css'), 'utf8'))

function tokens(selector) {
  const map = {}
  css.walkRules(selector, (rule) => rule.walkDecls(/^--/, (decl) => void (map[decl.prop.slice(2)] = decl.value)))
  return map
}
const light = tokens(':root')
const themes = { light, dark: { ...light, ...tokens('.dark') } }

/** "oklch(57.72% 0.2324 260 / 0.5)" → linear sRGB plus alpha. */
function parse(value) {
  const match = value.match(/^oklch\(([\d.]+)% ([\d.]+) ([\d.]+)(?: \/ ([\d.]+))?\)$/)
  assert.ok(match, `not an oklch color: ${value}`)
  const [l, c, h, alpha = 1] = match.slice(1).filter((part) => part !== undefined).map(Number)
  const [a, b] = [c * Math.cos((h * Math.PI) / 180), c * Math.sin((h * Math.PI) / 180)]
  const L = (l / 100 + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const M = (l / 100 - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const S = (l / 100 - 0.0894841775 * a - 1.291485548 * b) ** 3
  const rgb = [
    4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S,
    -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S,
    -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S,
  ]
  return { rgb: rgb.map((channel) => Math.min(1, Math.max(0, channel))), alpha }
}

const encode = (x) => (x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055)
const decode = (x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)
/** Browsers blend in gamma-encoded sRGB. */
const over = (top, below) =>
  top.rgb.map((channel, i) => decode(encode(channel) * top.alpha + encode(below[i]) * (1 - top.alpha)))
const luminance = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b

function contrast(theme, text, ...surfaces) {
  const surface = surfaces.reduceRight((below, name) => over(parse(theme[name]), below), [1, 1, 1])
  const [a, b] = [luminance(over(parse(theme[text]), surface)), luminance(surface)].sort((x, y) => y - x)
  return (a + 0.05) / (b + 0.05)
}

// text, then the surfaces under it from top to bottom
const pairs = [
  ['foreground', 'background'],
  ['card-foreground', 'card'],
  ['popover-foreground', 'popover'],
  ['secondary-foreground', 'secondary'],
  ['accent-foreground', 'accent'],
  ['muted-foreground', 'background'],
  ['muted-foreground', 'card'],
  ['muted-foreground', 'elevated'],
  ['muted-foreground', 'recessed'],
  ['primary-foreground', 'primary'],
  ['destructive-foreground', 'destructive'],
  ['contrast-foreground', 'contrast'],
  ['link', 'background'],
  ['link', 'card'],
  ...['info', 'success', 'warning', 'destructive'].flatMap((status) => [
    [`${status}-text`, `${status}-tint`, 'background'],
    [`${status}-text`, `${status}-tint`, 'card'],
  ]),
]

for (const [name, theme] of Object.entries(themes)) {
  for (const [text, ...surfaces] of pairs) {
    test(`${name}: ${text} is readable on ${surfaces.join(' over ')}`, () => {
      const ratio = contrast(theme, text, ...surfaces)
      assert.ok(ratio >= 4.5, `contrast is ${ratio.toFixed(2)}, WCAG AA needs 4.5`)
    })
  }
}

test('dark defines every color that light defines', () => {
  const dark = tokens('.dark')
  const missing = Object.keys(light).filter((name) => light[name].startsWith('oklch') && !(name in dark))
  assert.deepEqual(missing, [])
})
