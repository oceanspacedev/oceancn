#!/usr/bin/env node
// Adds oceancn/ui components to a React, Vue or Svelte project, and sets the project up first when needed.
//   npx oceancn@latest add button
// Published on npm as "oceancn". It has no dependencies: shadcn's own CLIs do the installing.
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const REGISTRY = (process.env.OCEANCN_REGISTRY_URL || 'https://raw.githubusercontent.com/oceanspacedev/oceancn/main/apps/docs/public/r').replace(/\/$/, '')
const frameworks = {
  react: { label: 'React', cli: 'shadcn@latest', init: ['-b', 'base', '-p', 'nova', '-y', '--no-monorepo'] },
  vue: { label: 'Vue', cli: 'shadcn-vue@latest', init: ['-p', 'nova', '-y'] },
  svelte: { label: 'Svelte', cli: 'shadcn-svelte@latest' },
}
const help = `oceancn/ui

  npx oceancn add button      Memasang komponen. Proyek yang belum siap disiapkan dulu.
  npx oceancn docs button     Menampilkan contoh dan API untuk framework proyek ini
  npx oceancn list            Menampilkan semua komponen
  npx oceancn ai              Memasang atau memperbarui panduan untuk AI

  --all                       Memasang semua komponen
  --overwrite                 Mengganti komponen yang sudah ada dengan versi terbaru
  --react, --vue, --svelte    Memilih framework, kalau proyek memakai lebih dari satu`

/** An error the person can act on. It is shown without a stack trace. */
class Problem extends Error {}

const at = (file) => path.join(process.cwd(), file)
const read = (file) => readFileSync(at(file), 'utf8')
const firstOf = (files) => files.find((file) => existsSync(at(file)))

/** Runs a command quietly. Its output only matters when it fails. `question` is one it asks anyway: Enter accepts it. */
function run(command, args, question) {
  return new Promise((resolve, reject) => {
    const windows = process.platform === 'win32'
    const child = spawn(command, args, { stdio: [question ? 'pipe' : 'ignore', 'pipe', 'pipe'], shell: windows, env: { ...process.env, CI: '1' } })
    let output = ''
    let answered = false
    child.stdin?.on('error', () => {}) // it may be gone before the answer arrives
    child.stdout.on('data', (chunk) => {
      output += chunk
      if (!question || answered || !output.includes(question)) return
      answered = true
      child.stdin.write('\r')
    })
    child.stderr.on('data', (chunk) => (output += chunk))
    child.on('error', (error) => reject(new Problem(`${command} tidak bisa dijalankan: ${error.message}`)))
    child.on('close', (code) => (code === 0 ? resolve(output) : reject(new Problem(`${output.trim()}\n\nPerintah ini gagal: ${command} ${args.join(' ')}`))))
  })
}

/** npx, pnpm dlx, yarn dlx and bunx all say who they are. What started this is surely there, so it starts the other CLIs too. */
const [, launcher, version] = (process.env.npm_config_user_agent ?? '').match(/^(npm|pnpm|yarn|bun)\/(\S+)/) ?? [, 'npm', '']
const runners = {
  npm: ['npx', '-y'],
  pnpm: ['pnpm', 'dlx'],
  yarn: version.startsWith('1.') ? ['npx', '-y'] : ['yarn', 'dlx', '-q'], // Yarn 1 has no dlx
  bun: ['bun', 'x', ...(process.versions.bun ? ['--bun'] : [])], // without Node, scripts have to run in Bun
}
const [runner, ...runnerArgs] = runners[launcher]
/** shadcn-svelte leaves Svelte to whoever installs it. Only yarn dlx has to be told. */
const command = ([cli, ...args]) => [...runnerArgs, ...(runner === 'yarn' && cli === frameworks.svelte.cli ? ['-p', cli, '-p', 'svelte@5', 'shadcn-svelte'] : [cli]), ...args]
const start = (args, question) => run(runner, command(args), question)
const byHand = (args) => [runner, ...command(args).filter((arg) => !['-y', '-q'].includes(arg))].join(' ')

const packages = () => {
  const { dependencies, devDependencies } = JSON.parse(read('package.json'))
  return { ...dependencies, ...devDependencies }
}

/** The lockfile tells what the project uses. A new project may not have one yet. */
const manager = () =>
  ({ 'package-lock.json': 'npm', 'pnpm-lock.yaml': 'pnpm', 'yarn.lock': 'yarn', 'bun.lock': 'bun', 'bun.lockb': 'bun' })[
    firstOf(['pnpm-lock.yaml', 'yarn.lock', 'bun.lock', 'bun.lockb', 'package-lock.json'])
  ] ?? launcher

/** Not a plain `install`: pnpm and Yarn refuse to change the lockfile with that when CI is set, as `run` does. */
const install = (names) => run(manager(), [manager() === 'npm' ? 'install' : 'add', '-D', ...names])

/** Runs a command that one of the project's own packages brings. */
function runLocal(...args) {
  const [program, ...rest] = { npm: ['npx'], pnpm: ['pnpm', 'exec'], yarn: ['yarn', 'run'], bun: runners.bun }[manager()]
  return run(program, [...rest, ...args])
}

/** React has a file per component, Vue and Svelte a folder. */
const isInstalled = (name, files) => files.some((file) => file.includes(`/${name}/`) || path.posix.basename(file).startsWith(`${name}.`))

/** The project's own code, without what tools install or generate. */
function sources(directory = '.', kind = /\.([jt]sx?|vue|svelte)$/) {
  return readdirSync(at(directory), { withFileTypes: true }).flatMap((entry) => {
    const file = path.posix.join(directory, entry.name)
    if (entry.isDirectory()) return /^(\.|node_modules$|dist$|build$)/.test(entry.name) ? [] : sources(file, kind)
    return entry.isFile() && kind.test(entry.name) ? [file] : []
  })
}

function detect(flags) {
  if (!existsSync(at('package.json'))) throw new Problem('Tidak ada package.json di sini. Jalankan di folder proyek Anda.')
  const chosen = Object.keys(frameworks).filter((id) => flags.has(`--${id}`))
  const installed = packages()
  const found = chosen.length ? chosen : Object.keys(frameworks).filter((id) => installed[id] || (id === 'vue' && installed.nuxt))
  if (found.length === 1) return found[0]
  throw new Problem(
    found.length
      ? `Proyek ini memakai ${found.map((id) => frameworks[id].label).join(' dan ')}. Tambahkan salah satu: ${found.map((id) => `--${id}`).join(' atau ')}.`
      : 'React, Vue atau Svelte tidak ditemukan di package.json.',
  )
}

/** What a new Vite project lacks and shadcn insists on: Tailwind CSS and the @/ alias. SvelteKit 3 is one too. */
async function prepareVite() {
  const config = firstOf(['vite.config.ts', 'vite.config.mts', 'vite.config.js', 'vite.config.mjs'])
  if (!config) return // Next.js, Nuxt and others: shadcn's own setup says what is missing
  const typescript = existsSync(at('tsconfig.json'))
  const pathFiles = typescript ? ['tsconfig.json', 'tsconfig.app.json'].filter((file) => existsSync(at(file))) : ['jsconfig.json']
  const contents = Object.fromEntries(pathFiles.map((file) => [file, existsSync(at(file)) ? read(file) : '{}\n']))
  const installed = packages()
  const needsTailwind = !installed.tailwindcss
  let source = read(config)
  const needsAlias = !/["']@["']\s*:|tsconfigPaths/.test(source)
  const needsPaths = pathFiles.filter((file) => !contents[file].includes('"@/*"')) // `create vue` has it in one of the two
  if (!needsTailwind && !needsAlias && !needsPaths.length) return
  console.log(`Menyiapkan ${[needsTailwind && 'Tailwind CSS', (needsAlias || needsPaths.length) && 'alias @/'].filter(Boolean).join(' dan ')}`)

  // Work out every edit before the first one is written, so a project we cannot read stays as it was.
  const edits = {}
  let note
  const manual = (what) => new Problem(`${what}\nAtur sendiri sekali, lalu ulangi perintah ini: https://ui.shadcn.com/docs/installation/vite`)
  const imports = []
  if (needsTailwind) {
    if (!/\bplugins:\s*\[/.test(source)) throw manual(`Daftar plugins tidak ditemukan di ${config}.`)
    imports.push("import tailwindcss from '@tailwindcss/vite'")
    source = source.replace(/\bplugins:\s*\[/, (match) => `${match}tailwindcss(), `)

    const entry = firstOf(['src/main.tsx', 'src/main.ts', 'src/main.jsx', 'src/main.js'])
    const css = entry && read(entry).match(/import\s+["'](\.[^"']+\.css)["']/)?.[1]
    if (!css) throw manual('File CSS utama tidak ditemukan. Biasanya diimpor di src/main.')
    const file = path.posix.join('src', css)
    const text = read(file)
    // The example page of `create vite` (new and old) and `create vue`. Its styles win from the theme: pale text, dark buttons.
    if (/--social-bg|rgba\(255, 255, 255, 0\.87\)|@import ["']\.\/base\.css["']/.test(text)) {
      const example = file.replace(/\.css$/, '.contoh.css')
      edits[example] = text
      edits[file] = '@import "tailwindcss";\n'
      note = `Gaya contoh di ${file} menimpa warna oceancn/ui, jadi dipindahkan ke ${example}`
    } else edits[file] = `@import "tailwindcss";\n${text}`
  }
  if (needsAlias) {
    const alias = "'@': fileURLToPath(new URL('./src', import.meta.url))"
    if (!source.includes('fileURLToPath')) imports.unshift("import { fileURLToPath } from 'node:url'")
    if (/\balias:\s*\{/.test(source)) source = source.replace(/\balias:\s*\{/, (match) => `${match} ${alias},`)
    else if (/\b(alias|resolve):/.test(source) || !source.includes('defineConfig({')) throw manual(`Alias @/ tidak bisa ditambahkan otomatis di ${config}.`)
    else source = source.replace('defineConfig({', `defineConfig({\n  resolve: { alias: { ${alias} } },`)
  }
  for (const file of needsPaths) {
    const text = contents[file]
    const paths = '"paths": { "@/*": ["./src/*"] }'
    if (/"paths"\s*:/.test(text)) throw manual(`${file} sudah punya "paths" tanpa "@/*".`)
    const options = /("compilerOptions"\s*:\s*\{)(\s*\})?/
    edits[file] = options.test(text)
      ? text.replace(options, (_, open, empty) => `${open}\n    ${paths}${empty ? '\n  }' : ','}`)
      : text.replace(/\{(\s*\})?/, (_, empty) => `{\n  "compilerOptions": {\n    ${paths}\n  }${empty ? '\n}' : ','}`)
  }
  if (source !== read(config)) edits[config] = [...imports, source].join('\n')

  const missing = [...(needsTailwind ? ['tailwindcss', '@tailwindcss/vite'] : []), ...(needsAlias && typescript && !installed['@types/node'] ? ['@types/node'] : [])]
  if (missing.length) await install(missing)
  for (const [file, text] of Object.entries(edits)) writeFileSync(at(file), text)
  if (note) console.log(note)
}

/** SvelteKit brings its own ways to add Tailwind CSS and, in version 2, an alias. */
async function prepareKit() {
  if (!packages().tailwindcss) {
    console.log('Menyiapkan Tailwind CSS')
    await start(['sv@latest', 'add', 'tailwindcss=plugins:none', '--no-git-check', '--no-install'])
    await install(['tailwindcss', '@tailwindcss/vite'])
  }
  const config = firstOf(['svelte.config.js', 'svelte.config.ts'])
  if (config && /^\D*2\b/.test(packages()['@sveltejs/kit'])) {
    const source = read(config)
    if (!/["']@["']\s*:/.test(source)) {
      const place = [/\balias:\s*\{/, /\bkit:\s*\{/].find((pattern) => pattern.test(source))
      if (!place) throw new Problem(`Alias @/ tidak bisa ditambahkan otomatis di ${config}.\nTambahkan alias: { '@': './src' } di dalam kit, lalu ulangi perintah ini.`)
      console.log('Menyiapkan alias @/')
      writeFileSync(at(config), source.replace(place, (match) => (match.startsWith('alias') ? `${match} '@': './src',` : `${match}\n    alias: { '@': './src' },`)))
    }
  } else await prepareVite()
  // Writes the aliases shadcn-svelte looks for.
  await runLocal('svelte-kit', 'sync')
}

/** shadcn-svelte asks for everything it is not told, so tell it everything. The folders are those of React and Vue. */
function svelteOptions() {
  const css = readdirSync(at('src'), { recursive: true })
    .map((file) => path.posix.join('src', String(file).replaceAll('\\', '/')))
    .find((file) => file.endsWith('.css') && /@import\s+["']tailwindcss["']/.test(read(file)))
  if (!css) throw new Problem('File CSS yang mengimpor Tailwind tidak ditemukan di src.')
  const alias = { components: '@/components', lib: '@/lib', utils: '@/lib/utils', hooks: '@/hooks', ui: '@/components/ui' }
  return ['--preset', 'nova', '--base-color', 'neutral', '--css', css, '--no-reinstall', ...Object.entries(alias).flatMap(([name, value]) => [`--${name}-alias`, value])]
}

async function download(file) {
  const response = await fetch(`${REGISTRY}/${file}`).catch((error) => {
    throw new Problem(`${file} tidak bisa diambil: ${error.cause?.message ?? error.message}`)
  })
  if (!response.ok) throw new Problem(`${file} tidak bisa diambil: HTTP ${response.status} dari ${REGISTRY}`)
  return response.text()
}

/** Where AI tools look for a guide by themselves: Claude Code in its own folder, most others in the shared one. */
const guides = ['.agents/skills/oceancn/SKILL.md', '.claude/skills/oceancn/SKILL.md']
/** The guides are written for npx. */
const inOurWords = (text) => text.replaceAll('npx -y oceancn@latest', [runner, ...runnerArgs, 'oceancn@latest'].join(' '))

async function writeGuide() {
  const text = inOurWords(await download('skill.md'))
  for (const file of guides) {
    mkdirSync(path.dirname(at(file)), { recursive: true })
    writeFileSync(at(file), text)
  }
}

/** Saves the guide in the project. An empty folder gets it on the screen: tools that create a project want the folder empty. */
async function ai() {
  if (!existsSync(at('package.json'))) return console.log(inOurWords(await download('skill.md')))
  await writeGuide()
  console.log(`Panduan untuk AI tersimpan di:\n${guides.map((file) => `  ${file}`).join('\n')}\n\nKalau Anda AI: baca ${guides[0]} sekarang, lalu ikuti isinya.`)
}

/** A component's examples and API, with this project's own import paths. */
async function docs(id, names) {
  const aliases = existsSync(at('components.json')) ? JSON.parse(read('components.json')).aliases : {}
  const ui = aliases.ui ?? (aliases.components ? `${aliases.components}/ui` : '@/components/ui')
  const end = ui.startsWith('#') ? '/index.js' : '' // # imports need the full path
  const files = sources()
  const pages = await Promise.all(names.map((name) => download(`${id}/docs/${name}.md`)))
  const written = pages.map((page) =>
    inOurWords(page)
      .replace(/^Pasang: `.* add (.*)`$/m, (line, needed) => (needed.split(' ').every((name) => isInstalled(name, files)) ? 'Sudah terpasang di proyek ini.' : line))
      .replace(/"@\/components\/ui\/([\w-]+)"/g, `"${ui}/$1${end}"`)
      .replace(/"@\/hooks\//g, `"${aliases.hooks ?? '@/hooks'}/`),
  )
  console.log(written.join('\n---\n\n'))
}

/** shadcn's CLIs load this font, in Vue from Google. The theme uses another one, so nobody would see it. */
const geist = /^@import (url\()?["'](@fontsource-variable\/geist|https:\/\/fonts\.googleapis\.com\/css2\?family=Geist[:&]).*\n+/m
const usesGeist = () => sources('.', /\.css$/).some((file) => geist.test(read(file)))

async function setup(id) {
  await (packages()['@sveltejs/kit'] ? prepareKit() : prepareVite())
  const options = id === 'svelte' ? svelteOptions() : frameworks[id].init
  console.log('Menyiapkan shadcn')
  try {
    await start([frameworks[id].cli, 'init', ...options], id === 'svelte' && 'Continue?')
  } catch (error) {
    rmSync(at('components.json'), { force: true }) // written first, and it would make the next try skip this step
    throw error
  }
  if (!existsSync(at('components.json'))) throw new Problem(`shadcn belum siap. Jalankan "${byHand([frameworks[id].cli, 'init'])}", lalu ulangi perintah ini.`)
}

/** The theme goes in once. Later runs leave it alone, because people change its colors. */
function hasTheme() {
  const css = JSON.parse(read('components.json')).tailwind?.css
  return Boolean(css && existsSync(at(css)) && read(css).includes('--color-recessed'))
}

/**
 * Installs components and returns the files that were left as they were. At the first file someone changed, shadcn's
 * CLIs ask what to do, and without an answer they stop and still report success. So they may overwrite everything,
 * and whatever was there before is put back.
 */
async function add(id, names, overwrite) {
  // shadcn writes this line or leaves it out depending on the order of the components. That is no edit.
  const code = (content) => content.toString().replace(/^["']use client["'];?\s*/, '')
  const before = new Map(overwrite ? [] : sources().map((file) => [file, readFileSync(at(file))]))
  const kept = []
  const finishFirst = () => {} // Ctrl+C ends the child process, then the files below are still put back
  process.on('SIGINT', finishFirst)
  try {
    await start([frameworks[id].cli, 'add', ...names.map((name) => `${REGISTRY}/${id}/${name}.json`), '--yes', '--overwrite'])
  } finally {
    for (const [file, content] of before) {
      const written = existsSync(at(file)) && readFileSync(at(file))
      if (written && written.equals(content)) continue
      writeFileSync(at(file), content)
      if (!written || code(written) !== code(content)) kept.push(file)
    }
    process.off('SIGINT', finishFirst)
  }
  const files = sources()
  const absent = names.filter((name) => name !== 'theme' && !isInstalled(name, files))
  if (absent.length) throw new Problem(`Tidak terpasang: ${absent.join(', ')}. Coba: ${byHand([frameworks[id].cli, 'add', `${REGISTRY}/${id}/${absent[0]}.json`])}`)
  return kept
}

/** Pages on the site that are made of other components. */
const recipes = ['date-picker', 'typography']

function check(names, index) {
  for (const name of names) {
    if (name === 'theme' || index.includes(name)) continue
    const similar = index.filter((known) => known.includes(name) || name.includes(known))
    throw new Problem(`Tidak ada komponen "${name}".${similar.length ? ` Mungkin maksud Anda: ${similar.join(', ')}.` : ' Lihat daftarnya dengan "list".'}`)
  }
}

async function main() {
  const args = process.argv.slice(2)
  const flags = new Set(args.filter((arg) => arg.startsWith('-')))
  const [command, ...names] = args.filter((arg) => !arg.startsWith('-'))
  const unknown = [...flags].filter((flag) => !['--all', '--overwrite', '--help', '-h', ...Object.keys(frameworks).map((id) => `--${id}`)].includes(flag))
  if (unknown.length) throw new Problem(`Pilihan tidak dikenal: ${unknown.join(', ')}\n\n${help}`)
  if (!command || flags.has('--help') || flags.has('-h')) return console.log(help)
  if (!['add', 'docs', 'list', 'ai'].includes(command)) throw new Problem(`Perintah tidak dikenal: ${command}\n\n${help}`)

  if (command === 'ai') return ai()
  const id = command !== 'list' && detect(flags) // the list is the same everywhere
  const index = JSON.parse(await download('index.json'))
  if (command === 'list') return console.log(index.join('\n'))
  if (command === 'docs') {
    if (!names.length) throw new Problem('Sebutkan komponennya, misalnya: docs button')
    check(names, [...index, ...recipes])
    return docs(id, [...new Set(names)])
  }

  const wanted = flags.has('--all') ? index : [...new Set(names)]
  if (!wanted.length) throw new Problem('Sebutkan komponennya, misalnya: add button')
  check(wanted, index)

  const ownFont = usesGeist()
  if (!existsSync(at('components.json'))) await setup(id)
  const theme = hasTheme() ? [] : ['theme']
  console.log(`Memasang ${[...(theme.length ? ['tema'] : []), ...(flags.has('--all') ? ['semua komponen'] : wanted)].join(', ')}`)
  const kept = await add(id, [...new Set([...theme, ...wanted])], flags.has('--overwrite'))
  const { css } = JSON.parse(read('components.json')).tailwind ?? {}
  if (!ownFont && css && existsSync(at(css)) && geist.test(read(css))) writeFileSync(at(css), read(css).replace(geist, '').trimStart())
  // Together with the theme, so only once: whoever deletes the guide does not get it back.
  const guided = theme.length > 0 && !guides.some((file) => existsSync(at(file))) && (await writeGuide().then(() => true, () => false))
  if (kept.length) console.log(`\nDibiarkan karena sudah Anda ubah atau versinya lama:\n${kept.map((file) => `  ${file}`).join('\n')}\nTambahkan --overwrite untuk menggantinya dengan versi terbaru.`)

  const { aliases } = JSON.parse(read('components.json'))
  const folder = `${aliases.ui ?? `${aliases.components}/ui`}/${wanted.length === 1 ? wanted[0] : '<komponen>'}`
  console.log(`\nSelesai. Impor dari "${folder}${folder.startsWith('#') ? '/index.js' : ''}".`) // # imports need the full path
  if (guided) console.log(`Panduan untuk AI ikut dipasang di ${guides.map((file) => file.split('/')[0]).join(' dan ')}. Sekarang cukup minta, misalnya: "Buatkan halaman daftar pelanggan".`)
}

await main().catch((error) => {
  console.error(error instanceof Problem ? error.message : error)
  process.exitCode = 1
})
