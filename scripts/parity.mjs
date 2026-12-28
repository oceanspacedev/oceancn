// Renders every demo and example in React, Vue and Svelte and fails when they do not look the same.
// Usage: node scripts/parity.mjs [slug…]   (needs a built docs site: pnpm build)
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import pixelmatch from 'pixelmatch'
import { PNG } from 'pngjs'
import { launch, open, serve } from './lib/browser.mjs'

const root = path.resolve(import.meta.dirname, '..')
const out = path.join(root, '.parity')
const TOLERANCE = 40 // pixels: text antialiasing only

// What to do before the second screenshot. `on` is what to act on and `shows` is what should appear.
const TRIGGER = '[data-slot$="trigger"]'
const CONTENT = '[data-slot$="content"]'
const triggers = {
  'alert-dialog': { action: 'click' },
  combobox: { action: 'type', on: 'input', text: 'a' },
  'context-menu': { action: 'rightClick' },
  'data-table': { action: 'click' },
  'date-picker': { action: 'click' },
  dialog: { action: 'click' },
  drawer: { action: 'click' },
  'dropdown-menu': { action: 'click' },
  'hover-card': { action: 'hover' },
  'input-otp': { action: 'type', on: 'input', text: '1234', shows: '[data-slot="input-otp-slot"]' },
  menubar: { action: 'click' },
  'navigation-menu': { action: 'click' },
  popover: { action: 'click' },
  select: { action: 'click' },
  sheet: { action: 'click' },
  sidebar: { action: 'click', on: '[data-slot="sidebar-trigger"]', shows: '[data-slot="sidebar"][data-state="collapsed"]' },
  sonner: { action: 'click', on: 'button', shows: '[data-sonner-toast]' },
  toast: { action: 'click', on: 'button', shows: '[data-slot="toast"]' },
  tooltip: { action: 'hover' },
}

// Demos that cannot match to the pixel. They still have to load and open without errors.
const different = {
  calendar: 'every framework has its own calendar, with its own month menus and weekday names',
  chart: 'Recharts, Unovis and LayerChart each lay out their own axes',
  'date-picker': 'see calendar',
}

const properties = [
  'color', 'background-color', 'background-image', 'border-top-width', 'border-top-color', 'border-bottom-width', 'border-top-left-radius',
  'box-shadow', 'font-size', 'font-weight', 'line-height', 'padding-top', 'padding-left', 'gap', 'opacity', 'outline-width', 'text-decoration-line',
]

const freeze = `
  *, *::before, *::after { animation-duration: 0s !important; animation-delay: 0s !important; transition: none !important; caret-color: transparent !important; }
  [data-segmented] { visibility: hidden !important; }
  [data-code], [data-for]:not([data-preview]) { display: none !important; }
  /* Popups are placed on whole pixels, so their triggers have to start on one too. */
  [data-preview] > div { justify-content: flex-start !important; }
`

const readSlots = (page, properties) =>
  page.evaluate((properties) => {
    const visible = [...document.querySelectorAll('[data-slot]')].filter((element) => element.getClientRects().length)
    return visible.map((element) => {
      const style = getComputedStyle(element)
      const box = element.getBoundingClientRect()
      return {
        slot: element.dataset.slot,
        style: { width: box.width.toFixed(1), height: box.height.toFixed(1), ...Object.fromEntries(properties.map((name) => [name, style.getPropertyValue(name)])) },
      }
    })
  }, properties)

async function capture(browser, base, slug, fw) {
  const errors = []
  const page = await open(browser, `${base}/komponen/${slug}`, { fw, onError: (error) => errors.push(error) })
  await page.addStyleTag({ content: freeze })
  await page.mouse.move(0, 0)
  const size = page.viewport()
  const shots = {}
  const shoot = async (state) => {
    // Reka selects the text of an autofocused input, the others do not. That is behavior, not style.
    await page.evaluate(() => document.activeElement?.setSelectionRange?.(0, 0))
    for (const theme of ['light', 'dark']) {
      await page.evaluate((dark) => document.documentElement.classList.toggle('dark', dark), theme === 'dark')
      shots[`${state}-${theme}`] = { png: PNG.sync.read(Buffer.from(await page.screenshot())), slots: await readSlots(page, properties) }
    }
  }
  // Tall enough for every example on the page.
  await page.setViewport({ ...size, height: Math.max(size.height, await page.evaluate(() => document.documentElement.scrollHeight)) })
  await shoot('closed')
  await page.setViewport(size)
  if (triggers[slug]) {
    const { action, on = TRIGGER, shows = CONTENT, text } = triggers[slug]
    const trigger = await page.$(`[data-for~="${fw}"][data-preview] :is(${on})`)
    if (!trigger) errors.push('no trigger found')
    else {
      if (action === 'rightClick') await trigger.click({ button: 'right' })
      else if (action === 'type') await trigger.type(text)
      else await trigger[action]()
      const opened = await page
        .waitForFunction((shows) => [...document.querySelectorAll(shows)].some((e) => e.getClientRects().length), { timeout: 3000 }, shows)
        .catch(() => null)
      if (!opened) errors.push('did not open')
      await new Promise((resolve) => setTimeout(resolve, 250))
      // The three frameworks share one style, so a title that it hides is missing everywhere and still counts as equal.
      const hidden = await page.evaluate(() =>
        [...document.querySelectorAll('[data-slot$="-title"]')].filter((e) => getComputedStyle(e).display === 'none').map((e) => e.dataset.slot),
      )
      for (const slot of new Set(hidden)) errors.push(`${slot} is hidden`)
      await shoot('open')
    }
  }
  await page.browserContext().close()
  return { shots, errors }
}

function compareSlots(reference, other) {
  const notes = new Set()
  const group = (slots) => Map.groupBy(slots, (entry) => entry.slot)
  const [a, b] = [group(reference), group(other)]
  for (const [slot, entries] of a) {
    const matches = b.get(slot)
    if (!matches) continue // slot names are not identical upstream; the pixels decide
    entries.slice(0, matches.length).forEach((entry, index) => {
      for (const [name, value] of Object.entries(entry.style)) {
        const found = matches[index].style[name]
        if (found !== value) notes.add(`${slot} ${name}: ${value} → ${found}`)
      }
    })
  }
  return [...notes]
}

const only = process.argv.slice(2)
const slugs = (await readdir(path.join(root, 'apps/docs/src/demos')))
  .filter((file) => file.endsWith('.tsx'))
  .map((file) => file.replace('.tsx', ''))
  .filter((slug) => !only.length || only.includes(slug))
const jobs = [...slugs]
const examples = Object.entries(JSON.parse(await readFile(path.join(root, 'apps/docs/src/generated/examples.json'), 'utf8')))
  .filter(([slug]) => slugs.includes(slug))
  .flatMap(([, list]) => list)

await rm(out, { recursive: true, force: true })
await mkdir(out, { recursive: true })
const site = await serve(path.join(root, 'apps/docs/dist'))
const browser = await launch()
let failures = 0
let comparisons = 0

async function run(slug) {
  const results = await Promise.all(['react', 'vue', 'svelte'].map((fw) => capture(browser, site.url, slug, fw)))
  const lines = []
  results.forEach((result, index) => result.errors.forEach((error) => lines.push(`  ${['react', 'vue', 'svelte'][index]}: ${error}`)))
  for (const [index, fw] of [[1, 'vue'], [2, 'svelte']]) {
    for (const [state, { png, slots }] of Object.entries(results[0].shots)) {
      const other = results[index].shots[state]
      if (!other || different[slug]) continue
      comparisons++
      const diff = new PNG({ width: png.width, height: png.height })
      const changed = pixelmatch(png.data, other.png.data, diff.data, png.width, png.height, { threshold: 0.1 })
      if (changed <= TOLERANCE) continue
      const name = `${slug}-${state}`
      await Promise.all([
        writeFile(path.join(out, `${name}-react.png`), PNG.sync.write(png)),
        writeFile(path.join(out, `${name}-${fw}.png`), PNG.sync.write(other.png)),
        writeFile(path.join(out, `${name}-${fw}-diff.png`), PNG.sync.write(diff)),
      ])
      lines.push(`  ${fw} (${state}): ${changed} pixels differ from React`, ...compareSlots(slots, other.slots).slice(0, 8).map((note) => `    ${note}`))
    }
  }
  if (lines.length) {
    failures++
    console.log(`✗ ${slug}\n${lines.join('\n')}`)
  }
}

const workers = Math.max(1, Math.min(4, Math.floor(os.availableParallelism() / 2)))
await Promise.all(Array.from({ length: workers }, async () => {
  for (let job = jobs.shift(); job; job = jobs.shift()) await run(job)
}))
await browser.close()
site.close()

console.log(
  failures
    ? `\n${failures} of ${slugs.length} demos differ. Screenshots are in .parity/`
    : `✓ ${slugs.length} demos and ${examples.length} examples, ${comparisons} comparisons: Vue and Svelte match React in light and dark (not compared: ${Object.keys(different).join(', ')})`,
)
process.exit(failures ? 1 : 0) // Chrome can leave a socket behind that keeps Node waiting
