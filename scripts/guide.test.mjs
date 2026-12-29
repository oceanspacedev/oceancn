// The guide for AI tools may only name what exists. An AI believes it without checking.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { test } from 'node:test'
import { build, readTokens } from './build.mjs'

const root = path.resolve(import.meta.dirname, '..')
const { output, index } = await build()
const skill = output.get('skills/oceancn/SKILL.md')
const api = JSON.parse(output.get('apps/docs/src/generated/api.json'))
const pages = [...output].filter(([file]) => /\/r\/\w+\/docs\//.test(file))

test('the skill follows the standard, so tools accept it', () => {
  const [, header] = skill.match(/^---\n([^]*?)\n---\n/)
  assert.match(header, /^name: oceancn$/m)
  const description = header.match(/^description: (.*)$/m)[1]
  assert.ok(description.length <= 1024, `the description has ${description.length} characters`)
  assert.doesNotMatch(description, /: /, 'a colon and a space end the value in YAML')
  assert.ok(skill.split('\n').length < 500)
})

test('the skill lists every component', () => {
  assert.deepEqual(Object.keys(index.react).filter((name) => !skill.includes(`- \`${name}\`: `)), [])
})

test('the skill only names parts that all three frameworks have', () => {
  const parts = new Set(Object.values(api).flatMap(({ parts }) => parts))
  const others = ['Toaster', 'Link', 'Form', 'Inertia'] // Sonner and Toast both have the first, the others are from Inertia
  const named = [...skill.matchAll(/`<?([A-Z][a-z]+(?:[A-Z][a-z]+)*)\b[^`]*`/g)].map((match) => match[1])
  assert.ok(named.length > 20)
  assert.deepEqual(named.filter((name) => !parts.has(name) && !others.includes(name)), [])
})

test('the skill only names colors that the theme has', async () => {
  const { light, theme } = readTokens(await readFile(path.join(root, 'packages/styles/tokens.css'), 'utf8'))
  const colors = [...skill.split('## Warna')[1].split('\n## ')[0].matchAll(/(?:bg|text|border)-([a-z-]+)/g)].map((match) => match[1])
  assert.ok(colors.length > 12)
  assert.deepEqual(colors.filter((name) => !(name in light) || !(`color-${name}` in theme)), [])
})

test('every component has a page per framework, written for a project', () => {
  for (const framework of ['react', 'vue', 'svelte']) {
    for (const name of Object.keys(index.react)) assert.ok(output.has(`apps/docs/public/r/${framework}/docs/${name}.md`), `${framework}: ${name}`)
  }
  for (const [file, text] of pages) {
    assert.doesNotMatch(text, /@oceancn\/|\bundefined\b(?!>)|-(react|vue|svelte)"/, file)
    assert.match(text, /^# .+\n\n.+/, file)
    if (file.includes('/react/')) assert.doesNotMatch(text, /asChild|class="/, file)
  }
})

test('llms.txt holds the same rules as the skill', () => {
  const llms = output.get('apps/docs/public/llms.txt')
  for (const heading of skill.match(/^## .*/gm)) assert.ok(llms.includes(heading), heading)
  assert.doesNotMatch(llms, /<!--|^---$/m)
})
