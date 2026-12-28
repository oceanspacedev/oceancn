// Style guide with live reload: edits in packages/styles and components/ are compiled into all three frameworks.
import { spawn } from 'node:child_process'
import { watch } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = path.resolve(import.meta.dirname, '..')
const docs = path.join(root, 'apps/docs')
const compile = () =>
  new Promise((resolve) => spawn(process.execPath, ['scripts/build.mjs'], { cwd: root, stdio: ['ignore', 'ignore', 'inherit'] }).on('exit', resolve))

if ((await compile()) !== 0) process.exit(1)

// Astro's API instead of its CLI, which moves itself to the background when an AI agent starts it.
process.chdir(docs)
const { dev } = await import(pathToFileURL(createRequire(path.join(docs, 'package.json')).resolve('astro')).href)
// A cache of its own: a build empties the default one, and pages already served would stop working.
await dev({ root: docs, vite: { cacheDir: 'node_modules/.vite-dev' } })

let timer
let running = false
let again = false
async function rebuild() {
  if (running) return void (again = true)
  running = true
  const failed = (await compile()) !== 0 // the error is already on screen, and the server stays up
  console.log(failed ? 'Styles not updated.' : 'Styles compiled into React, Vue and Svelte.')
  running = false
  if (again) {
    again = false
    rebuild()
  }
}
for (const folder of ['packages/styles', 'components']) {
  watch(path.join(root, folder), { recursive: true }, (_, file) => {
    if (file === 'base.css') return // written by the build
    clearTimeout(timer)
    timer = setTimeout(rebuild, 80)
  })
}
