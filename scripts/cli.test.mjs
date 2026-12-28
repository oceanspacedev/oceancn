// Runs cli/oceancn.mjs in small projects. The package managers are stand-ins that note how they were called, so nothing is downloaded.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { chmod, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import os from 'node:os'
import path from 'node:path'
import { after, test } from 'node:test'

const root = path.resolve(import.meta.dirname, '..')
const cli = path.join(root, 'cli/oceancn.mjs')
const index = await readFile(path.join(root, 'apps/docs/public/r/index.json'), 'utf8')
const temporary = await mkdtemp(path.join(os.tmpdir(), 'oceancn-cli-'))
const skill = await readFile(path.join(root, 'apps/docs/public/r/skill.md'), 'utf8')
const page = await readFile(path.join(root, 'apps/docs/public/r/react/docs/button.md'), 'utf8')
let guide = skill // null: a registry that has none
const server = createServer((request, response) => {
  if (request.url === '/skill.md') return guide ? response.end(guide) : response.writeHead(404).end()
  response.end(request.url.endsWith('/docs/button.md') ? page : index)
})
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
const registry = `http://127.0.0.1:${server.address().port}`
after(async () => {
  server.close()
  await rm(temporary, { recursive: true })
})

// Like the real ones: `init` writes components.json, and `add` writes each component and its button. ONLY limits what arrives.
const standIn = `#!/usr/bin/env node
const fs = require('node:fs'), path = require('node:path')
const args = process.argv.slice(2)
fs.appendFileSync('calls.log', [path.basename(process.argv[1]), ...args].join(' ') + '\\n')
if (args.includes('init')) {
  const css = args.includes('--css') ? args[args.indexOf('--css') + 1] : 'src/index.css'
  fs.writeFileSync('components.json', JSON.stringify({ tailwind: { css }, aliases: { components: '@/components', ui: '@/components/ui' } }))
  if (process.env.INIT_FAILS) process.exit(1)
}
if (process.env.FONT && args.includes(process.env.FONT_IN)) fs.writeFileSync('src/index.css', process.env.FONT + fs.readFileSync('src/index.css', 'utf8'))
if (args.includes('add') && args.includes('--yes')) {
  fs.mkdirSync('src/components/ui', { recursive: true })
  for (const name of args.filter((a) => a.startsWith('http')).map((a) => path.basename(a, '.json')).concat('button')) {
    if (process.env.ONLY && process.env.ONLY !== name) continue
    if (name === 'theme') fs.appendFileSync('src/index.css', '--color-recessed: x;')
    else fs.writeFileSync('src/components/ui/' + name + '.tsx', 'new ' + name)
  }
}`
const bin = path.join(temporary, 'bin')
await mkdir(bin)
for (const name of ['npm', 'npx', 'pnpm', 'yarn', 'bun']) {
  await writeFile(path.join(bin, name), standIn)
  await chmod(path.join(bin, name), 0o755)
}

let count = 0
async function project(files) {
  const directory = path.join(temporary, `project-${count++}`)
  for (const [file, text] of Object.entries(files)) {
    await mkdir(path.dirname(path.join(directory, file)), { recursive: true })
    await writeFile(path.join(directory, file), typeof text === 'string' ? text : JSON.stringify(text))
  }
  await mkdir(directory, { recursive: true })
  const read = (file) => readFile(path.join(directory, file), 'utf8').catch(() => '')
  const run = (args, env = {}) =>
    new Promise((resolve) => {
      const child = spawn(process.execPath, [cli, ...args], {
        cwd: directory,
        env: { ...process.env, PATH: `${bin}${path.delimiter}${process.env.PATH}`, OCEANCN_REGISTRY_URL: registry, npm_config_user_agent: 'npm/11.0.0 node/v22.12.0', ...env },
      })
      let output = ''
      child.stdout.on('data', (chunk) => (output += chunk))
      child.stderr.on('data', (chunk) => (output += chunk))
      child.on('close', (code) => resolve({ code, output }))
    })
  return { directory, read, run }
}

const vite = {
  'package.json': { dependencies: { react: '19' }, devDependencies: { vite: '8' } },
  'vite.config.ts': "import react from '@vitejs/plugin-react'\nexport default defineConfig({\n  plugins: [react()],\n})\n",
  'tsconfig.json': '{\n  "files": [],\n  "references": []\n}\n',
  'tsconfig.app.json': '{\n  "compilerOptions": {\n    /* Bundler mode */\n    "noEmit": true\n  }\n}\n',
  'src/main.tsx': "import './index.css'\n",
  'src/index.css': 'body { margin: 0 }\n',
}
const ready = {
  'package.json': { dependencies: { react: '19' } },
  'components.json': { tailwind: { css: 'src/index.css' }, aliases: { components: '@/components', ui: '@/components/ui' } },
  'src/index.css': '--color-recessed: x;',
}

test('uses the registry that the components are built for', async () => {
  const { registryUrl } = JSON.parse(await readFile(path.join(root, 'oceancn.config.json'), 'utf8'))
  assert.ok((await readFile(cli, 'utf8')).includes(`'${registryUrl}'`), registryUrl)
})

for (const [agent, add, dlx] of [
  ['npm/10.9.4 node/v22.12.0', 'npm install', 'npx -y'],
  ['pnpm/11.6.0 npm/? node/v22.12.0', 'pnpm add', 'pnpm dlx'],
  ['yarn/4.19.0 npm/? node/v22.12.0', 'yarn add', 'yarn dlx -q'],
  ['yarn/1.22.19 npm/? node/v22.12.0', 'yarn add', 'npx -y'], // it has no dlx
  ['bun/1.3.1 npm/? node/v22.12.0', 'bun add', 'bun x'],
  ['', 'npm install', 'npx -y'], // started with node
]) {
  test(`keeps to what started it: ${agent || 'nothing'}`, async () => {
    const { read, run } = await project(vite)
    const { code, output } = await run(['add', 'card'], { npm_config_user_agent: agent })
    assert.equal(code, 0, output)
    const calls = (await read('calls.log')).trim().split('\n')
    assert.equal(calls.length, 3)
    assert.ok(calls[0].startsWith(`${add} -D tailwindcss `), calls[0])
    assert.ok(calls[1].startsWith(`${dlx} shadcn@latest init `), calls[1])
    assert.ok(calls[2].startsWith(`${dlx} shadcn@latest add `), calls[2])
  })
}

test('installs with what the project already uses', async () => {
  const { read, run } = await project({ ...vite, 'pnpm-lock.yaml': '' })
  await run(['add', 'card'])
  assert.match(await read('calls.log'), /^pnpm add -D tailwindcss .*\nnpx -y shadcn@latest init /)
})

test('sets up an empty Vite project, then adds the theme and the component', async () => {
  const { read, run } = await project(vite)
  const { code, output } = await run(['add', 'card'])
  assert.equal(code, 0, output)
  assert.match(output, /Impor dari "@\/components\/ui\/card"/)
  const config = await read('vite.config.ts')
  assert.match(config, /plugins: \[tailwindcss\(\), react\(\)\]/)
  assert.match(config, /alias: \{ '@': fileURLToPath/)
  assert.match(await read('src/index.css'), /^@import "tailwindcss";\nbody/)
  assert.deepEqual(JSON.parse(await read('tsconfig.json')).compilerOptions.paths, { '@/*': ['./src/*'] })
  assert.match(await read('tsconfig.app.json'), /"paths": \{ "@\/\*": \["\.\/src\/\*"\] \},\n    \/\* Bundler mode/)
  assert.deepEqual((await read('calls.log')).trim().split('\n'), [
    'npm install -D tailwindcss @tailwindcss/vite @types/node',
    'npx -y shadcn@latest init -b base -p nova -y --no-monorepo',
    `npx -y shadcn@latest add ${registry}/react/theme.json ${registry}/react/card.json --yes --overwrite`,
  ])
})

test('leaves out the font that shadcn brings, unless the project already had it', async () => {
  const fonts = ['@import "@fontsource-variable/geist";\n', "\n@import url('https://fonts.googleapis.com/css2?family=Geist:wght@400;500&display=swap');\n\n"]
  for (const env of [{ FONT: fonts[0], FONT_IN: 'init' }, { FONT: fonts[1], FONT_IN: 'add' }]) {
    const { read, run } = await project(vite)
    await run(['add', 'card'], env)
    assert.match(await read('src/index.css'), /^@import "tailwindcss";\nbody/)
  }
  const { read, run } = await project({ ...vite, 'src/index.css': fonts[0] })
  await run(['add', 'card'])
  assert.ok((await read('src/index.css')).includes(fonts[0]))
})

test('moves the styles of the example page aside, because they override the theme', async () => {
  const example = ':root { --social-bg: red; font: 18px sans-serif }\n'
  const { read, run } = await project({ ...vite, 'src/index.css': example })
  const { output } = await run(['add', 'card'])
  assert.match(await read('src/index.css'), /^@import "tailwindcss";\n--color-recessed/)
  assert.equal(await read('src/index.contoh.css'), example)
  assert.match(output, /dipindahkan ke src\/index\.contoh\.css/)
})

test('adds the alias only where it is missing, as in `create vue`', async () => {
  const { read, run } = await project({
    ...vite,
    'package.json': { dependencies: { vue: '3', tailwindcss: '4' } },
    'vite.config.ts': "export default defineConfig({\n  plugins: [vue()],\n  resolve: { alias: { '@': '/src' } },\n})\n",
    'tsconfig.app.json': '{ "compilerOptions": { "paths": { "@/*": ["./src/*"] } } }',
  })
  const { code, output } = await run(['add', 'card'])
  assert.equal(code, 0, output)
  assert.deepEqual(JSON.parse(await read('tsconfig.json')).compilerOptions.paths, { '@/*': ['./src/*'] })
  assert.doesNotMatch(await read('vite.config.ts'), /fileURLToPath/)
  assert.doesNotMatch(await read('calls.log'), /install/)
})

test('changes nothing in a Vite project it cannot read', async () => {
  const { read, run } = await project({ ...vite, 'vite.config.ts': 'export default makeConfig()\n' })
  const { code, output } = await run(['add', 'card'])
  assert.equal(code, 1)
  assert.match(output, /plugins tidak ditemukan/)
  assert.equal(await read('calls.log'), '')
  assert.equal(await read('src/index.css'), vite['src/index.css'])
})

test('keeps edited components and still adds the others', async () => {
  const { read, run } = await project({ ...ready, 'src/components/ui/button.tsx': 'my button' })
  const { code, output } = await run(['add', 'card'])
  assert.equal(code, 0, output)
  assert.equal(await read('src/components/ui/button.tsx'), 'my button')
  assert.equal(await read('src/components/ui/card.tsx'), 'new card')
  assert.match(output, /Dibiarkan[^]*src\/components\/ui\/button\.tsx/)
  assert.doesNotMatch(await read('calls.log'), /theme\.json/)
})

test('replaces edited components with --overwrite', async () => {
  const { read, run } = await project({ ...ready, 'src/components/ui/button.tsx': 'my button' })
  assert.doesNotMatch((await run(['add', 'button', '--overwrite'])).output, /Dibiarkan/)
  assert.equal(await read('src/components/ui/button.tsx'), 'new button')
})

test('does not call a file edited when only "use client" differs', async () => {
  const { run } = await project({ ...ready, 'src/components/ui/button.tsx': '"use client"\n\nnew button' })
  assert.doesNotMatch((await run(['add', 'card'])).output, /Dibiarkan/)
})

test('fails when shadcn reports success without installing everything', async () => {
  const { run } = await project(ready)
  const { code, output } = await run(['add', 'card', 'badge'], { ONLY: 'card' })
  assert.equal(code, 1)
  assert.match(output, /Tidak terpasang: badge/)
})

test('a failed setup is tried again the next time', async () => {
  const { read, run } = await project({ ...vite, 'package.json': { dependencies: { react: '19', tailwindcss: '4' } }, 'tsconfig.json': '{ "compilerOptions": { "paths": { "@/*": ["./src/*"] } } }' })
  assert.equal((await run(['add', 'card'], { INIT_FAILS: '1' })).code, 1)
  assert.equal(await read('components.json'), '')
})

for (const [version, config, before, after] of [
  ['^3.2.0', 'vite.config.ts', 'export default defineConfig({\n  plugins: [sveltekit()],\n})\n', /resolve: \{ alias: \{ '@': fileURLToPath/],
  ['^2.70.0', 'svelte.config.js', 'export default { kit: { adapter: adapter() } }\n', /kit: \{\n    alias: \{ '@': '\.\/src' \}, adapter/],
  ['^2.70.0', 'svelte.config.js', "export default { kit: { alias: { $data: './data' } } }\n", /alias: \{ '@': '\.\/src', \$data: '\.\/data' \}/],
]) {
  test(`SvelteKit ${version} imports from @/ like React and Vue (${config})`, async () => {
    const { read, run } = await project({
      'package.json': { devDependencies: { svelte: '5', '@sveltejs/kit': version, tailwindcss: '4', '@types/node': '22' } },
      'tsconfig.json': '{ "compilerOptions": { "strict": true } }',
      'src/routes/layout.css': "@import 'tailwindcss';\n",
      [config]: before,
    })
    const { code, output } = await run(['add', 'card'])
    assert.equal(code, 0, output)
    assert.match(output, /Impor dari "@\/components\/ui\/card"\./)
    assert.match(await read(config), after)
    assert.match(await read('calls.log'), /^npx svelte-kit sync\nnpx .* init .*--css src\/routes\/layout\.css .*--ui-alias @\/components\/ui\n/)
  })
}

test('adds Tailwind CSS to SvelteKit in a way that may change the lockfile, and gives yarn dlx the Svelte that shadcn-svelte needs', async () => {
  const { read, run } = await project({
    'package.json': { devDependencies: { svelte: '5', '@sveltejs/kit': '^2.70.0' } },
    'svelte.config.js': 'export default { kit: {} }\n',
    'src/routes/layout.css': "@import 'tailwindcss';\n", // `sv` writes it
  })
  const { code, output } = await run(['add', 'card'], { npm_config_user_agent: 'yarn/4.19.0' })
  assert.equal(code, 0, output)
  const calls = (await read('calls.log')).trim().split('\n').map((call) => call.split(' ').slice(0, 8).join(' '))
  assert.deepEqual(calls, [
    'yarn dlx -q sv@latest add tailwindcss=plugins:none --no-git-check --no-install',
    'yarn add -D tailwindcss @tailwindcss/vite',
    'yarn run svelte-kit sync',
    'yarn dlx -q -p shadcn-svelte@latest -p svelte@5 shadcn-svelte',
    'yarn dlx -q -p shadcn-svelte@latest -p svelte@5 shadcn-svelte',
  ])
})

const guides = ['.agents/skills/oceancn/SKILL.md', '.claude/skills/oceancn/SKILL.md']

test('the first component brings the guide for AI tools, later ones do not', async () => {
  const { directory, read, run } = await project(vite)
  const { output } = await run(['add', 'card'], { npm_config_user_agent: 'pnpm/11.6.0' })
  assert.match(output, /Panduan untuk AI ikut dipasang di \.agents dan \.claude/)
  for (const file of guides) assert.equal(await read(file), skill.replaceAll('npx -y oceancn@latest', 'pnpm dlx oceancn@latest'))
  for (const file of guides) await rm(path.join(directory, file))
  assert.doesNotMatch((await run(['add', 'badge'])).output, /Panduan/)
  for (const file of guides) assert.equal(await read(file), '', 'someone deleted it on purpose')
})

test('installs components even when the guide cannot be fetched', async () => {
  const { read, run } = await project(vite)
  guide = null
  const { code, output } = await run(['add', 'card'])
  guide = skill
  assert.equal(code, 0, output)
  assert.doesNotMatch(output, /Panduan/)
  assert.equal(await read(guides[0]), '')
})

test('`ai` saves the guide in a project, and shows it in an empty folder', async () => {
  const { read, run } = await project({ ...ready, [guides[1]]: 'an older guide' })
  assert.match((await run(['ai'])).output, /baca \.agents\/skills\/oceancn\/SKILL\.md/)
  for (const file of guides) assert.equal(await read(file), skill)
  const empty = await project({})
  assert.equal((await empty.run(['ai'])).output.trim(), skill.trim())
  assert.equal(await empty.read(guides[0]), '', 'tools that create a project want the folder empty')
})

test('`docs` shows a component the way this project imports it', async () => {
  const aliases = { components: '#lib/components', ui: '#lib/components/ui' }
  const { run } = await project({ ...ready, 'components.json': { tailwind: { css: 'src/index.css' }, aliases } })
  const before = await run(['docs', 'button'], { npm_config_user_agent: 'bun/1.3.1' })
  assert.equal(before.code, 0, before.output)
  assert.match(before.output, /^# Button \(React\)/)
  assert.match(before.output, /from "#lib\/components\/ui\/button\/index\.js"/)
  assert.doesNotMatch(before.output, /"@\/components/)
  assert.match(before.output, /Pasang: `bun x oceancn@latest add button`/)
  await run(['add', 'button'])
  assert.match((await run(['docs', 'button'])).output, /Sudah terpasang di proyek ini\./)
})

test('explains what is wrong', async () => {
  const both = { 'package.json': { dependencies: { react: '19', vue: '3' } } }
  const cases = [
    [{}, ['add', 'card'], /Tidak ada package\.json/],
    [{ 'package.json': {} }, ['add', 'card'], /tidak ditemukan di package\.json/],
    [both, ['add', 'card'], /React dan Vue\. Tambahkan salah satu: --react atau --vue/],
    [ready, ['add'], /Sebutkan komponennya/],
    [ready, ['docs'], /Sebutkan komponennya/],
    [ready, ['docs', 'table-data'], /Mungkin maksud Anda: table/],
    [ready, ['add', 'date-picker'], /Tidak ada komponen "date-picker"/],
    [ready, ['add', 'stepper'], /Tidak ada komponen "stepper"\. Lihat daftarnya/],
    [ready, ['add', 'table-data'], /Tidak ada komponen "table-data"\. Mungkin maksud Anda: table/],
    [ready, ['add', 'card', '--force'], /Pilihan tidak dikenal: --force/],
  ]
  await Promise.all(cases.map(async ([files, args, message]) => {
    const { read, run } = await project(files)
    const { code, output } = await run(args)
    assert.equal(code, 1, args.join(' '))
    assert.match(output, message)
    assert.equal(await read('calls.log'), '')
  }))
  assert.equal((await (await project({})).run(['list'])).output.trim(), JSON.parse(index).join('\n'))
})
