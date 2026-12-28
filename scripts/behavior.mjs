// Uses the demos in the built style guide the way a person would, once per framework: mouse, keyboard, then what is on screen.
// Usage: node scripts/behavior.mjs [demo …]   (run `pnpm build` first)
import assert from 'node:assert/strict'
import path from 'node:path'
import { launch, open, serve } from './lib/browser.mjs'

const root = path.resolve(import.meta.dirname, '..')
const all = ['react', 'vue', 'svelte']

/** Helpers bound to one page. `scope` is the preview of the framework under test; popups live outside of it. */
function helpers(page, fw) {
  const scope = `[data-for~="${fw}"][data-preview]`
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
  /** Wait until `read` returns what is expected, and show the last value if it never does. */
  const expect = async (what, read, expected, timeout = 3000) => {
    const end = Date.now() + timeout
    for (let value; ; await wait(50)) {
      value = await read()
      try {
        return assert.deepEqual(value, expected)
      } catch {
        if (Date.now() > end) throw new Error(`${what}: expected ${JSON.stringify(expected)}, found ${JSON.stringify(value)}`)
      }
    }
  }
  const texts = (selector) =>
    page.evaluate(
      (selector) => [...document.querySelectorAll(selector)].filter((e) => e.getClientRects().length).map((e) => e.textContent.trim().replace(/\s+/g, ' ')),
      selector,
    )
  const count = async (selector) => (await texts(selector)).length
  /** The visible element that matches, optionally by its exact text or label. */
  const find = async (selector, name) => {
    const end = Date.now() + 3000
    for (;;) {
      const handle = await page.evaluateHandle(
        (selector, name) =>
          [...document.querySelectorAll(selector)].find(
            (e) => e.getClientRects().length && (name === undefined || e.textContent.trim().replace(/\s+/g, ' ') === name || e.getAttribute('aria-label') === name),
          ) ?? null,
        selector,
        name,
      )
      const element = handle.asElement()
      if (element) return element
      if (Date.now() > end) throw new Error(`not on screen: ${selector}${name === undefined ? '' : ` "${name}"`}`)
      await wait(50)
    }
  }
  /** Act once the element has come to rest on screen: popups and toasts slide in, and lists render again while they filter. */
  const settled = async (selector, name, action) => {
    for (let last = '', tries = 0; ; tries++) {
      const element = await find(selector, name)
      const place = await element.evaluate((e) => JSON.stringify(e.getBoundingClientRect()))
      if (place === last) {
        try {
          return await element[action]()
        } catch (error) {
          if (tries > 40) throw new Error(`cannot ${action} ${selector} "${name ?? ''}": ${error.message}`)
        }
      }
      last = place
      await wait(50)
    }
  }
  const click = (selector, name) => settled(selector, name, 'click')
  const hover = (selector, name) => settled(selector, name, 'hover')
  const attribute = async (selector, name, attribute) => (await find(selector, name)).evaluate((e, attribute) => e.getAttribute(attribute), attribute)
  const value = (selector) => page.evaluate((selector) => document.querySelector(selector)?.value, selector)
  const press = async (...keys) => {
    for (const key of keys) {
      await page.keyboard.press(key)
      await wait(60)
    }
  }
  return { page, fw, scope, wait, expect, texts, count, find, click, hover, attribute, value, press }
}

const tests = {
  'data-table': async ({ scope, expect, texts, count, click, attribute, press, page, find }) => {
    const rows = `${scope} tbody tr`
    const cell = (n) => `${rows} td:nth-child(${n})` // 1 is the checkbox
    const footer = `${scope} [data-slot="data-table-footer"]`
    const shows = (what, text) => expect(what, async () => (await texts(footer))[0].includes(text), true)
    const sorted = () => page.evaluate((scope) => [...document.querySelectorAll(`${scope} th`)].map((e) => e.getAttribute('aria-sort')).filter(Boolean), scope)

    await expect('first page', () => count(rows), 5)
    await shows('range', '1–5 dari 48')

    await click(`${scope} th button`, 'Total')
    await expect('sorted', sorted, ['ascending'])
    await expect('lowest first', async () => (await texts(cell(6)))[0], 'Rp 750.000')
    await click(`${scope} th button`, 'Total')
    await expect('sorted', sorted, ['descending'])
    await expect('highest first', async () => (await texts(cell(6)))[0], 'Rp 6.625.000')
    await click(`${scope} th button`, 'Total')
    await expect('unsorted again', sorted, [])
    await click(`${scope} th button`, 'Jatuh tempo')
    await click(`${scope} th button`, 'Jatuh tempo')
    await expect('dates sort by time, not by their text', async () => (await texts(cell(2)))[0], 'INV-048')
    await click(`${scope} th button`, 'Jatuh tempo')

    await click(`${scope} nav button`, 'Halaman berikutnya')
    await shows('second page', 'Halaman 2 dari 10')
    await (await find(`${scope} input[type="search"]`)).type('bumi')
    await shows('search goes back to page one', 'Halaman 1 dari 2')
    await expect('only matches', async () => [...new Set(await texts(cell(3)))], ['Bumi Raya'])
    await (await find(`${scope} input[type="search"]`)).type('zzz')
    await expect('nothing found', async () => (await texts(`${scope} [data-slot="data-table-empty"] p`))[0], 'Tidak ada faktur yang cocok.')
    await click(`${scope} [data-slot="data-table-empty"] button`, 'Hapus pencarian')
    await shows('search cleared', '1–5 dari 48')

    const checkbox = `${scope} [role="checkbox"]`
    await click(`${scope} tbody [role="checkbox"]`)
    await shows('one selected', '1 dari 48 dipilih')
    await expect('select-all is mixed', () => attribute(checkbox, 'Pilih semua baris di halaman ini', 'aria-checked'), 'mixed')
    await click(checkbox, 'Pilih semua baris di halaman ini')
    await shows('page selected', '5 dari 48 dipilih')
    await expect('select-all is checked', () => attribute(checkbox, 'Pilih semua baris di halaman ini', 'aria-checked'), 'true')
    await find(`${scope} button`, 'Kirim pengingat')
    await click(`${scope} nav button`, 'Halaman terakhir')
    await expect('last page', () => count(rows), 3)
    await shows('selection survives paging', '5 dari 48 dipilih')
    await expect('no next page', () => page.evaluate((scope) => document.querySelector(`${scope} [aria-label="Halaman berikutnya"]`).disabled, scope), true)
    await click(`${scope} nav button`, 'Halaman pertama')
    await click(checkbox, 'Pilih semua baris di halaman ini')
    await shows('selection cleared', '1–5 dari 48')
    await click(checkbox, 'Pilih semua baris di halaman ini')
    await expect('checked in one click', () => attribute(checkbox, 'Pilih semua baris di halaman ini', 'aria-checked'), 'true')
    await click(checkbox, 'Pilih semua baris di halaman ini')
    await shows('selection cleared', '1–5 dari 48')
    await expect('actions gone', () => count(`${scope} [data-slot="data-table-toolbar"] button`), 1)

    await click(`${scope} [data-slot="select-trigger"]`)
    await click('[role="option"]', '25')
    await expect('25 rows', () => count(rows), 25)
    await shows('fewer pages', 'Halaman 1 dari 2')
    // Reka and Bits block the page until a list has faded out.
    await expect('list closed', () => count('[role="option"]'), 0)
    await expect('page usable again', () => page.evaluate(() => getComputedStyle(document.body).pointerEvents), 'auto')

    await click(`${scope} button`, 'Kolom')
    await click('[role="menuitemcheckbox"]', 'Status')
    await expect('column hidden', async () => (await texts(`${scope} th`)).includes('Status'), false)
    await expect('menu stays open', () => count('[role="menuitemcheckbox"]'), 5)
    await press('Escape')
    await expect('menu closed', () => count('[role="menuitemcheckbox"]'), 0)
  },

  toast: async ({ scope, expect, texts, count, click, hover, page, wait, find }) => {
    const toast = '[data-slot="toast"]'
    await click(`${scope} button`, 'Kirim faktur')
    await expect('title', () => texts(`${toast} [data-slot="toast-title"]`), ['Faktur dikirim'])
    await expect('description', () => texts(`${toast} [data-slot="toast-description"]`), ['INV-012 ke Bumi Raya'])
    await click(`${toast} button`, 'Urungkan')
    await expect('the action closes it', () => count(toast), 0)

    await click(`${scope} button`, 'Berhasil')
    await click(`${scope} button`, 'Gagal')
    await expect('two toasts', () => count(toast), 2)
    await expect('types', () => page.evaluate((toast) => [...document.querySelectorAll(toast)].map((e) => e.dataset.type).sort(), toast), ['error', 'success'])
    await hover(toast)
    await wait(5600)
    await expect('hovering keeps them', () => count(toast), 2)
    await page.mouse.move(5, 5)
    await expect('they leave by themselves', () => count(toast), 0, 7000)

    await click(`${scope} button`, 'Peringatan')
    await wait(500)
    const box = await (await find(toast)).boundingBox()
    await page.mouse.move(box.x + 40, box.y + box.height / 2)
    await page.mouse.down()
    await page.mouse.move(box.x + 240, box.y + box.height / 2, { steps: 12 })
    await page.mouse.up()
    await expect('swiped away', () => count(toast), 0, 1500)
  },

  sonner: async ({ scope, expect, texts, click }) => {
    await click(`${scope} button`, 'Berhasil')
    await expect('title', async () => (await texts('[data-sonner-toast] [data-title]')).length, 1)
  },

  combobox: async ({ scope, expect, texts, count, click, value, press, page, fw }) => {
    const single = `${scope} [placeholder="Cari kota"]`
    const multiple = `${scope} [placeholder="Tambah cabang"]`
    const chips = async () => (await texts(`${scope} :is([data-slot="combobox-chip"], [data-reka-collection-item])`)).sort()
    await page.click(single)
    await page.type(single, 'me')
    await expect('filtered', () => texts('[role="option"]'), ['Medan'])
    await press('Enter')
    await expect('chosen with the keyboard', () => value(single), 'Medan')
    await expect('list closed', () => count('[role="option"]'), 0)

    await expect('chips', chips, ['Jakarta', 'Medan'])
    await page.click(multiple)
    await page.type(multiple, 'sur')
    await expect('filtered', () => texts('[role="option"]'), ['Surabaya'])
    await click('[role="option"]', 'Surabaya')
    await expect('chip added', chips, ['Jakarta', 'Medan', 'Surabaya'])
    await press('Escape')
    await expect('list closed', () => count('[role="option"]'), 0)
    // The first press only marks the last chip in Reka and Base UI, the second removes it.
    await page.focus(multiple)
    await press('Backspace')
    if ((await chips()).length === 3) await press('Backspace')
    await expect('Backspace removes the last chip', chips, ['Jakarta', 'Medan'])
    await page.click(`${scope} :is([data-slot="combobox-chip"], [data-reka-collection-item]) button`)
    await expect(`the button removes a chip (${fw})`, chips, ['Medan'])
  },

  direction: async ({ scope, expect, click, page, press, attribute }) => {
    const slider = `${scope} [data-slot="slider"] :is(input, [role="slider"])`
    const now = () => page.evaluate((slider) => { const e = document.querySelector(slider); return Number(e.getAttribute('aria-valuenow') ?? e.value) }, slider)
    await expect('starts right to left', () => attribute(`${scope} [dir]`, undefined, 'dir'), 'rtl')
    await page.focus(slider)
    await press('ArrowLeft')
    await expect('left is more', now, 31)
    await click(`${scope} button`, 'Balik arah')
    await expect('left to right', () => attribute(`${scope} [dir]`, undefined, 'dir'), 'ltr')
    await page.focus(slider)
    await press('ArrowLeft')
    await expect('left is less', now, 30)
  },

  command: async ({ scope, expect, texts, page, press }) => {
    const chosen = () => texts(`${scope} [data-slot="command-item"]:is([data-selected]:not([data-selected="false"]), [data-highlighted])`)
    await page.click(`${scope} input`)
    await press('ArrowDown')
    await expect('the arrow moves the highlight', async () => (await chosen()).length, 1)
    await page.type(`${scope} input`, 'tagi')
    await expect('filtered', async () => (await texts(`${scope} [data-slot="command-item"]`)).map((text) => text.split(' ')[0].replace(/⌘.*/, '')), ['Tagihan'])
    await page.type(`${scope} input`, 'zzz')
    await expect('nothing found', () => texts(`${scope} [data-slot="command-empty"]`), ['Tidak ada hasil.'])
  },

  drawer: async ({ scope, expect, texts, count, click, press, page, wait }) => {
    await click(`${scope} button`, 'Buka filter')
    await expect('open', () => texts('[data-slot="drawer-title"]'), ['Filter transaksi'])
    await wait(600)
    const bottom = await page.evaluate(() => Math.round(innerHeight - document.querySelector('[data-slot="drawer-footer"]').getBoundingClientRect().bottom))
    assert.ok(bottom >= 0 && bottom < 40, `the drawer sits at the bottom edge, found ${bottom}px`)
    await press('Escape')
    await expect('closed', () => count('[data-slot="drawer-title"]'), 0)
    await expect('focus is back', () => page.evaluate(() => document.activeElement.textContent.trim()), 'Buka filter')
  },

  'date-picker': async ({ scope, expect, texts, count, click, page }) => {
    await click(`${scope} button`, 'Pilih tanggal')
    await page.waitForSelector('[data-slot="popover-content"] table')
    const days = await page.$$('[data-slot="popover-content"] table :is(button, [role="button"]):not([data-outside], [data-outside-view], [data-outside-month], [disabled], [aria-disabled="true"])')
    for (const day of days) if ((await day.evaluate((e) => e.textContent.trim())) === '15') { await day.click(); break }
    await expect('date shown', async () => /^15 \w+ \d{4}$/.test((await texts(`${scope} button`))[0]), true)
    await expect('closed', () => count('[data-slot="popover-content"]'), 0)
  },

  'navigation-menu': async ({ scope, expect, texts, count, click, press }) => {
    await click(`${scope} [data-slot="navigation-menu-trigger"]`, 'Produk')
    await expect('open', async () => (await texts('[data-slot="navigation-menu-content"] li')).length, 4)
    await press('Escape')
    await expect('closed', () => count('[data-slot="navigation-menu-content"] li'), 0)
  },

  'number-field': async ({ scope, expect, value, page }) => {
    await page.click(`${scope} [data-slot="increment"]`)
    await expect('one more', () => value(`${scope} input`), '3')
  },

  'pin-input': async ({ scope, expect, page }) => {
    await page.click(`${scope} input`)
    await page.keyboard.type('123456')
    await expect('one digit per box', () => page.evaluate((scope) => [...document.querySelectorAll(`${scope} [data-slot="pin-input-slot"]`)].map((e) => e.value).join(''), scope), '123456')
  },

  stepper: async ({ scope, expect, click, page }) => {
    await click(`${scope} button`, '3RekeningTujuan pencairan')
    await expect('third step', () => page.evaluate((scope) => [...document.querySelectorAll(`${scope} [data-slot="stepper-item"], ${scope} [data-state]:has(> button)`)].map((e) => e.dataset.state), scope), ['completed', 'completed', 'active'])
  },

  'tags-input': async ({ scope, expect, texts, page, press }) => {
    const tags = () => texts(`${scope} [data-reka-collection-item]`)
    await page.type(`${scope} input`, 'Baru')
    await press('Enter')
    await expect('tag added', tags, ['Prioritas', 'Grosir', 'Baru'])
    await page.click(`${scope} [data-reka-collection-item] button`)
    await expect('tag removed', tags, ['Grosir', 'Baru'])
  },

  form: async ({ scope, expect, texts, click, page }) => {
    await click(`${scope} button`, 'Simpan')
    await expect('messages', () => texts(`${scope} [data-slot="form-message"]`), ['Isi nama toko.', 'Isi alamat email yang benar.'])
    await page.type(`${scope} input[type="text"]`, 'Toko Laut')
    await page.type(`${scope} input[type="email"]`, 'toko@contoh.com')
    await click(`${scope} button`, 'Simpan')
    await expect('saved', () => texts(`${scope} [role="status"]`), ['Tersimpan: Toko Laut'])
  },
}
const only = { form: ['vue'], 'number-field': ['vue'], 'pin-input': ['vue'], stepper: ['vue'], 'tags-input': ['vue'] }

const wanted = process.argv.slice(2)
const jobs = Object.keys(tests)
  .filter((slug) => !wanted.length || wanted.includes(slug))
  .flatMap((slug) => (only[slug] ?? all).map((fw) => ({ slug, fw })))
const total = jobs.length
const site = await serve(path.join(root, 'apps/docs/dist'))
const browser = await launch()
let failures = 0

async function run({ slug, fw }) {
  const errors = []
  const page = await open(browser, `${site.url}/komponen/${slug}`, { fw, onError: (error) => errors.push(error) })
  try {
    await tests[slug](helpers(page, fw))
  } catch (error) {
    errors.unshift(error.message)
  }
  await page.browserContext().close()
  if (errors.length) failures++
  console.log(`${errors.length ? '✗' : '✓'} ${slug} (${fw})${errors.map((error) => `\n    ${error}`).join('')}`)
}

await Promise.all(Array.from({ length: 6 }, async () => {
  for (let job = jobs.shift(); job; job = jobs.shift()) await run(job)
}))
await browser.close()
site.close()
console.log(failures ? `\n${failures} of ${total} failed.` : `\nAll ${total} passed.`)
process.exit(failures ? 1 : 0) // Chrome can leave a socket behind that keeps Node waiting
