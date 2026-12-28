import assert from 'node:assert/strict'
import { test } from 'node:test'
import { applyStyle, expandClasses, parseStyle } from './lib/style.mjs'

const styles = {
  ours: parseStyle(`.cn-button { @apply h-9 rounded-lg; } .cn-icon { @apply [&_svg:not([class*='size-'])]:size-4; }`),
  fallback: parseStyle(`.cn-button { @apply h-8 px-4; } .cn-card { @apply p-6; }`),
}

test('a hook in our style replaces shadcn’s style for it completely', () => {
  assert.equal(expandClasses('cn-button flex', styles), 'flex h-9 rounded-lg')
})

test('a hook we do not style falls back to shadcn', () => {
  assert.equal(expandClasses('cn-card flex', styles), 'p-6 flex')
})

test('our style wins over classes in the markup, shadcn’s fallback does not', () => {
  assert.equal(expandClasses('cn-button h-12', styles), 'h-9 rounded-lg')
  assert.equal(expandClasses('cn-card p-2', styles), 'p-2')
})

test('hooks without any style are dropped', () => {
  assert.equal(expandClasses('cn-unknown flex', styles), 'flex')
})

test('works in every kind of string literal', () => {
  assert.equal(applyStyle(`<a className="cn-button" />`, styles), `<a className="h-9 rounded-lg" />`)
  assert.equal(applyStyle(`<a :class="cn('cn-button', props.class)" />`, styles), `<a :class="cn('h-9 rounded-lg', props.class)" />`)
  assert.equal(applyStyle(`<a class={cn("cn-card", className)} />`, styles), `<a class={cn("p-6", className)} />`)
})

test('selectors with quotes stay valid inside single and double quotes', () => {
  assert.equal(applyStyle(`cn('cn-icon', x)`, styles), `cn('[&_svg:not([class*=size-])]:size-4', x)`)
})

test('refuses to touch interpolated strings', () => {
  assert.throws(() => applyStyle('`cn-button ${x}`', styles), /interpolated/)
})
