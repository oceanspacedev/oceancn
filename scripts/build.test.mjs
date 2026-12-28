import assert from 'node:assert/strict'
import { access } from 'node:fs/promises'
import path from 'node:path'
import { test } from 'node:test'
import { build } from './build.mjs'

const root = path.resolve(import.meta.dirname, '..')
const { output, index } = await build()
const files = [...output]
const items = files.filter(([file]) => file.startsWith('apps/docs/public/r/')).map(([file, text]) => ({ file, ...JSON.parse(text) }))

test('all three frameworks ship the same components', () => {
  const [react, vue, svelte] = ['react', 'vue', 'svelte'].map((name) => Object.keys(index[name]).sort())
  assert.deepEqual(vue, react)
  assert.deepEqual(svelte, react)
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

test('every demo exists in all three frameworks', async () => {
  const slugs = files.filter(([file]) => file.includes('/previews/')).map(([file]) => path.basename(file, '.astro'))
  await Promise.all(slugs.flatMap((slug) => ['tsx', 'vue', 'svelte'].map((type) => access(path.join(root, `apps/docs/src/demos/${slug}.${type}`)))))
})
