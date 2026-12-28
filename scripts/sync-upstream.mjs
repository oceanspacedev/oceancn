// Copies the shadcn component sources (React, Vue, Svelte) into upstream/ at the
// commits pinned in oceancn.config.json. Never edit upstream/ by hand.
//
//   pnpm sync            use the pinned commits
//   pnpm sync --latest   move every pin to the newest commit first
import { execFile } from 'node:child_process'
import { cp, mkdtemp, readdir, readFile, rm, stat, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { promisify } from 'node:util'

const run = promisify(execFile)
const root = path.resolve(import.meta.dirname, '..')
const configPath = path.join(root, 'oceancn.config.json')
const config = JSON.parse(await readFile(configPath, 'utf8'))
const latest = process.argv.includes('--latest')

const isSource = (file) => !/(^|\/)_registry\.ts$|\.(test|spec)\.[jt]sx?$/.test(file)

async function sync(framework, source) {
  const git = (...args) => run('git', args, { cwd: checkout, maxBuffer: 1 << 26 })
  const checkout = await mkdtemp(path.join(tmpdir(), `oceancn-${framework}-`))
  try {
    if (latest) {
      const { stdout } = await run('git', ['ls-remote', source.repo, 'HEAD'])
      source.commit = stdout.split(/\s/)[0]
    }
    const wanted = [...Object.values(source.paths), ...Object.values(source.files ?? {}), source.license]
    await git('init', '-q')
    await git('sparse-checkout', 'set', '--no-cone', ...wanted.map((p) => `/${p}`))
    await git('fetch', '-q', '--depth', '1', '--filter=blob:none', source.repo, source.commit)
    await git('-c', `remote.origin.url=${source.repo}`, '-c', 'remote.origin.promisor=true', 'checkout', '-q', 'FETCH_HEAD')

    const target = path.join(root, 'upstream', framework)
    await rm(target, { recursive: true, force: true })
    for (const [name, from] of Object.entries(source.paths)) {
      await cp(path.join(checkout, from), path.join(target, name), { recursive: true, filter: isSource })
    }
    for (const [name, from] of Object.entries(source.files ?? {})) {
      await cp(path.join(checkout, from), path.join(target, name))
    }
    await cp(path.join(checkout, source.license), path.join(target, 'LICENSE'))
    return (await readdir(path.join(target, 'ui'))).length
  } finally {
    await rm(checkout, { recursive: true, force: true })
  }
}

await stat(path.join(root, 'upstream')) // fail early if run from a broken checkout
await Promise.all(
  Object.entries(config.upstream).map(async ([framework, source]) => {
    const count = await sync(framework, source)
    console.log(`${framework.padEnd(7)} ${source.commit.slice(0, 10)}  ${count} entries in ui/`)
  }),
)
if (latest) await writeFile(configPath, `${JSON.stringify(config, null, 2)}\n`)
