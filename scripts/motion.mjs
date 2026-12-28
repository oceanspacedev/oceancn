// Records what moves in the built style guide while a mouse and keyboard use it, and checks that React, Vue and Svelte
// move alike: the same parts, the same way, for as long, on the same curve.
// Usage: node scripts/motion.mjs [demo …] [--show]   (run `pnpm build` first)
import assert from 'node:assert/strict'
import path from 'node:path'
import { launch, open, serve } from './lib/browser.mjs'

const root = path.resolve(import.meta.dirname, '..')
const all = ['react', 'vue', 'svelte']

/** Runs in the page. Notes every animation and transition once, except those of colors and shadows, and endless ones. */
function record() {
  const seen = new WeakSet(document.getAnimations()) // what still runs from loading the page is not part of using it
  window.moves = new Set()
  const quiet = /color|shadow|outline|gradient|fill|stroke|visibility|display/
  const sides = ['top', 'right', 'bottom', 'left']
  /** The duration in the style. A transition that turns back halfway takes less. */
  const planned = (style, property) => {
    const names = style.transitionProperty.split(', ')
    const place = names.findIndex((name) => name === property || (name === 'inset' && sides.includes(property)))
    const durations = style.transitionDuration.split(', ')
    return parseFloat(durations[Math.max(0, place) % durations.length]) * 1000
  }
  const look = () => {
    for (const animation of document.getAnimations()) {
      if (seen.has(animation)) continue
      seen.add(animation)
      const { target, pseudoElement } = animation.effect
      const property = animation.transitionProperty
      if (!target || (property && quiet.test(property))) continue
      if (pseudoElement && property === 'opacity') continue // the highlight between two items, only when a frame falls in between
      const slot = target.closest('[data-slot]')
      const part = slot === target ? '' : ' >' // an svg in one framework is a span in another
      const [first, last] = [0, -1].map((i) => animation.effect.getKeyframes().at(i))
      const { iterations, ...timing } = animation.effect.getTiming()
      const duration = property ? planned(getComputedStyle(target, pseudoElement), property) : timing.duration
      if (!duration || iterations === Infinity) continue
      const curve = property ? animation.effect.getTiming().easing : first.easing
      // A transition can start anywhere, an animation always starts or ends in the same place.
      const look = ({ opacity, transform, filter }) => [opacity, transform, filter].filter((value) => value && value !== 'none').join(' ')
      const way = property ? '' : ` ${look(first)} → ${look(last)}`
      window.moves.add(`${slot?.dataset.slot ?? '?'}${part}${pseudoElement ?? ''}: ${property ?? animation.animationName} ${Math.round(duration)}ms ${curve}${way}`)
    }
    requestAnimationFrame(look)
  }
  look()
}

/** A mouse and keyboard for one page. `scope` is the preview of the framework under test; popups live outside of it. */
function hands(page, fw) {
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
  const scope = `[data-for~="${fw}"][data-preview]`
  /** Middle of the nth visible match, once it stopped moving. */
  const spot = async (selector, nth = 0) => {
    for (let last, tries = 0; tries < 60; tries++) {
      const place = await page.evaluate(
        (selector, nth) => {
          const element = [...document.querySelectorAll(selector)].filter((e) => e.getClientRects().length).at(nth)
          if (!element) return null
          const { top, bottom } = element.getBoundingClientRect()
          if (top < 0 || bottom > innerHeight) element.scrollIntoView({ block: 'center' })
          const { x, y, width, height } = element.getBoundingClientRect()
          return [x + width / 2, y + height / 2]
        },
        selector,
        nth,
      )
      if (place && String(place) === String(last)) return place
      last = place
      await wait(50)
    }
    throw new Error(`not on screen: ${selector} [${nth}]`)
  }
  const hover = async (selector, nth) => page.mouse.move(...(await spot(selector, nth)), { steps: 4 })
  const down = async (selector, nth) => {
    await hover(selector, nth)
    await page.mouse.down()
  }
  const style = (selector, property, nth = 0, pseudo) =>
    page.evaluate((selector, property, nth, pseudo) => {
      const element = [...document.querySelectorAll(selector)].filter((e) => e.getClientRects().length).at(nth)
      return getComputedStyle(element, pseudo)[property]
    }, selector, property, nth, pseudo)
  return {
    page,
    scope,
    wait,
    hover,
    style,
    down,
    up: () => page.mouse.up(),
    click: async (selector, nth) => {
      await down(selector, nth)
      await wait(60)
      await page.mouse.up()
      await wait(350)
    },
    press: (key) => page.keyboard.press(key),
    away: async () => {
      await page.mouse.move(3, 3, { steps: 3 })
      await wait(300)
    },
    moves: () => page.evaluate(() => [...window.moves].sort()),
  }
}

/** Moves over the rows of an open list, like a person looking for one. */
const glide = async ({ hover, wait, moves }, item, list) => {
  for (const nth of [0, 1, 0]) {
    await hover(item, nth)
    await wait(90)
  }
  const found = await moves()
  assert.ok(found.some((move) => move.startsWith(`${list}::before: top 180ms`)), `the highlight of ${list} jumps`)
}

const demos = {
  button: async ({ scope, down, up, style, wait }) => {
    await down(`${scope} [data-slot="button"]`)
    await wait(200)
    assert.equal(await style(`${scope} [data-slot="button"]`, 'scale'), '0.97')
    await up()
  },
  'button-group': async ({ scope, down, up, style, wait }) => {
    await down(`${scope} [data-slot="button-group"] [data-slot="button"]`)
    await wait(200)
    assert.equal(await style(`${scope} [data-slot="button-group"] [data-slot="button"]`, 'scale'), 'none', 'a gap opens in the group')
    await up()
  },
  toggle: async ({ scope, click }) => click(`${scope} [data-slot="toggle"]`),
  checkbox: async ({ scope, click }) => click(`${scope} [data-slot="checkbox"]`, 2),
  'radio-group': async ({ scope, click }) => click(`${scope} [data-slot="radio-group-item"]`, 1),
  switch: async ({ scope, click, down, up, wait, page }) => {
    const inside = () =>
      page.evaluate((scope) => {
        const [track, thumb] = ['switch', 'switch-thumb'].map((slot) => document.querySelector(`${scope} [data-slot="${slot}"]`).getBoundingClientRect())
        return [thumb.left - track.left, track.right - thumb.right, thumb.width].map(Math.round)
      }, scope)
    assert.deepEqual(await inside(), [18, 0, 18])
    await down(`${scope} [data-slot="switch"]`)
    await wait(350)
    assert.deepEqual(await inside(), [14, 0, 22], 'pressed, the thumb stretches inside the track')
    await up()
    await wait(350)
    assert.deepEqual(await inside(), [0, 18, 18])
    await click(`${scope} [data-slot="switch"]`, 1)
  },
  slider: async ({ scope, down, up, wait }) => {
    await down(`${scope} [data-slot="slider-thumb"]`)
    await wait(200)
    await up()
  },
  tabs: async ({ scope, click, moves }) => {
    await click(`${scope} [data-slot="tabs-trigger"]`, 2)
    await click(`${scope} [data-slot="tabs-trigger"]`, 4)
    const found = await moves()
    assert.ok(found.some((move) => move.startsWith('tabs-list::before: left 180ms')), 'the active tab jumps')
  },
  accordion: async ({ scope, click }) => {
    await click(`${scope} [data-slot="accordion-trigger"]`, 1)
    await click(`${scope} [data-slot="accordion-trigger"]`, 1)
  },
  collapsible: async ({ scope, click }) => {
    await click(`${scope} button`)
    await click(`${scope} button`)
  },
  trace: async ({ scope, click }) => {
    await click(`${scope} [data-slot="trace-collapsible-trigger"]`)
    await click(`${scope} [data-slot="trace-collapsible-trigger"]`)
  },
  'input-otp': async ({ scope, click, page, wait }) => {
    await click(`${scope} [data-slot="input-otp-slot"]`)
    await page.keyboard.type('12', { delay: 80 })
    await wait(300)
  },
  'dropdown-menu': async (hand) => {
    await hand.click(`${hand.scope} button`)
    await glide(hand, '[role="menuitem"]', 'dropdown-menu-content')
    await hand.press('Escape')
    await hand.wait(300)
  },
  'context-menu': async (hand) => {
    await hand.hover(`${hand.scope} [data-slot="context-menu-trigger"]`)
    await hand.page.mouse.down({ button: 'right' })
    await hand.page.mouse.up({ button: 'right' })
    await hand.wait(350)
    await glide(hand, '[role="menuitem"]:not([data-disabled])', 'context-menu-content')
    await hand.press('Escape')
    await hand.wait(300)
  },
  menubar: async (hand) => {
    await hand.click(`${hand.scope} [data-slot="menubar-trigger"]`)
    await glide(hand, '[role="menuitem"]:not([data-slot="menubar-trigger"])', 'menubar-content')
    await hand.press('Escape')
    await hand.wait(300)
  },
  select: async (hand) => {
    await hand.click(`${hand.scope} [data-slot="select-trigger"]`)
    await glide(hand, '[role="option"]', 'select-content')
    await hand.press('Escape')
    await hand.wait(300)
  },
  combobox: async (hand) => {
    await hand.click(`${hand.scope} [data-slot="input-group-control"]`)
    await glide(hand, '[role="option"]', 'combobox-list')
    await hand.press('Escape')
    await hand.wait(300)
  },
  command: async (hand) => {
    await glide(hand, `${hand.scope} [data-slot="command-item"]`, 'command-list')
    await hand.press('Escape')
  },
  popover: async ({ scope, click, press, wait, down, up, style }) => {
    await down(`${scope} button`)
    await wait(200)
    assert.equal(await style(`${scope} button`, 'scale'), 'none', 'a popup would be placed next to the shrunken button')
    await up()
    await press('Escape')
    await wait(300)
    await click(`${scope} button`)
    await press('Escape')
    await wait(300)
  },
  'hover-card': async ({ scope, hover, wait, away }) => {
    await hover(`${scope} [data-slot="hover-card-trigger"]`)
    await wait(1100)
    await away()
    await wait(500)
  },
  tooltip: async ({ scope, hover, wait, away }) => {
    await hover(`${scope} [data-slot="tooltip-trigger"]`)
    await wait(900)
    await away()
    await wait(400)
  },
  dialog: async ({ scope, click, press, wait }) => {
    await click(`${scope} button`)
    await press('Escape')
    await wait(300)
  },
  'alert-dialog': async ({ scope, click, press, wait }) => {
    await click(`${scope} button`)
    await press('Escape')
    await wait(300)
  },
  sheet: async ({ scope, click, press, wait }) => {
    await click(`${scope} button`)
    await press('Escape')
    await wait(400)
  },
  'navigation-menu': async ({ scope, hover, wait, away }) => {
    await hover(`${scope} [data-slot="navigation-menu-trigger"]`)
    await wait(500)
    await away()
    await wait(500)
  },
}

/** Base UI moves a sheet with a transition where the others play an animation. It should still look the same. */
const sameLook = {
  sheet: (move) => move.replace(/: (?:opacity|translate|enter|exit) (\S+ \S+(?: \S+ \S+ \S+)?).*/, ': slide $1'),
}
/** Their markup differs too much to compare: one popup in React, a panel per menu in Vue, a viewport in Svelte. */
const apart = ['navigation-menu']

const args = process.argv.slice(2)
const show = args.includes('--show')
const chosen = args.filter((arg) => !arg.startsWith('--'))
const unknown = chosen.filter((name) => !demos[name])
if (unknown.length) throw new Error(`No such demo: ${unknown.join(', ')}. Choose from ${Object.keys(demos).join(', ')}.`)

const site = await serve(path.join(root, 'apps/docs/dist'))
const browser = await launch()
let failed = 0

async function check(name) {
  const use = demos[name]
  const problems = []
  const results = await Promise.all(
    all.map(async (fw) => {
      const page = await open(browser, `${site.url}/komponen/${name}/`, { fw })
      const hand = hands(page, fw)
      try {
        await page.evaluate(record)
        await use(hand)
      } catch (error) {
        problems.push(`${fw}: ${error.message.split('\n').slice(0, 3).join(' ')}`)
      }
      const moves = await hand.moves()
      await page.browserContext().close()
      if (!moves.length && name !== 'button-group') problems.push(`${fw}: nothing moves`)
      return [...new Set(moves.map(sameLook[name] ?? ((move) => move)))].sort()
    }),
  )
  const [react, ...others] = results
  if (!apart.includes(name)) others.forEach((moves, i) => {
    for (const move of react.filter((move) => !moves.includes(move))) problems.push(`${all[i + 1]} lacks  ${move}`)
    for (const move of moves.filter((move) => !react.includes(move))) problems.push(`${all[i + 1]} adds   ${move}`)
  })
  if (problems.length) failed++
  console.log(`${problems.length ? 'FAIL' : 'ok  '} ${name}`)
  if (show) for (const move of react) console.log(`       ${move}`)
  for (const problem of problems) console.log(`     - ${problem}`)
}

/** For people who asked for less motion, nothing takes longer than a millisecond, and everything still opens and closes. */
async function still() {
  const problems = []
  await Promise.all(
    all.map(async (fw) => {
      const page = await open(browser, `${site.url}/komponen/dialog/`, { fw })
      const hand = hands(page, fw)
      const popup = '[data-slot="dialog-content"]'
      try {
        await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
        await page.evaluate(record)
        await hand.click(`${hand.scope} button`)
        assert.ok(await page.$(popup), 'the dialog does not open')
        await hand.press('Escape')
        await hand.wait(200)
        assert.equal(await page.$(popup), null, 'the dialog does not close')
        const slow = (await hand.moves()).filter((move) => !/ 1ms /.test(move))
        assert.deepEqual(slow, [], 'still moves')
      } catch (error) {
        problems.push(`${fw}: ${error.message.split('\n').slice(0, 3).join(' ')}`)
      }
      await page.browserContext().close()
    }),
  )
  if (problems.length) failed++
  console.log(`${problems.length ? 'FAIL' : 'ok  '} less motion`)
  for (const problem of problems) console.log(`     - ${problem}`)
}

// Two at a time: six pages at once is what a small computer can still time well.
const queue = Object.keys(demos).filter((name) => !chosen.length || chosen.includes(name))
await Promise.all(
  [1, 2].map(async () => {
    while (queue.length) await check(queue.shift())
  }),
)
if (!chosen.length) await still()
await browser.close()
site.close()
if (failed) process.exitCode = 1
