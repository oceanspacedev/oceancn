import { createServer } from 'node:http'
import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import puppeteer from 'puppeteer-core'

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' }

const chromes = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
]

/** Serve a built site on a free local port. */
export async function serve(directory) {
  const server = createServer(async (request, response) => {
    const url = decodeURIComponent(new URL(request.url, 'http://localhost').pathname)
    let file = path.join(directory, url)
    if (!file.startsWith(directory)) return response.writeHead(403).end()
    if (!path.extname(file)) file = path.join(file, 'index.html')
    try {
      const body = await readFile(file)
      response.writeHead(200, { 'content-type': types[path.extname(file)] ?? 'application/octet-stream' }).end(body)
    } catch {
      response.writeHead(404).end()
    }
  })
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  return { url: `http://127.0.0.1:${server.address().port}`, close: () => server.close() }
}

export async function launch() {
  const executablePath = chromes.find((candidate) => candidate && existsSync(candidate))
  if (!executablePath) throw new Error('Chrome was not found. Set CHROME_PATH to its executable.')
  return puppeteer.launch({ executablePath, headless: true, args: ['--hide-scrollbars', '--force-color-profile=srgb'] })
}

/** Open a page with every framework's preview visible and hydrated. */
export async function open(browser, url, { theme = 'light', fw = 'all', width = 1280, height = 900, onError } = {}) {
  // A window of its own: background tabs never fire the IntersectionObserver that hydrates demos.
  const context = await browser.createBrowserContext()
  const page = await context.newPage()
  await page.setViewport({ width, height })
  if (onError) {
    page.on('console', (message) => ['error', 'warn'].includes(message.type()) && onError(`${message.type()}: ${message.text()}`))
    page.on('pageerror', (error) => onError(`exception: ${error.message}`))
    page.on('response', (response) => response.status() >= 400 && onError(`${response.status()}: ${response.url()}`))
  }
  await page.evaluateOnNewDocument((theme, fw) => {
    localStorage.setItem('oceancn-theme', theme)
    localStorage.setItem('oceancn-fw', fw)
  }, theme, fw)
  await page.goto(url, { waitUntil: 'load' })
  // Demos hydrate when they scroll into view.
  await page.evaluate(async (fw) => {
    const pending = () => [...document.querySelectorAll('astro-island[ssr]')].filter((island) => fw === 'all' || island.closest(`[data-for~="${fw}"]`))
    for (let i = 0; i < 50 && pending().length; i++) {
      for (const island of pending()) (island.firstElementChild ?? island).scrollIntoView({ block: 'center' })
      await new Promise((resolve) => setTimeout(resolve, 60))
    }
    scrollTo(0, 0)
    await document.fonts.ready
    await new Promise((resolve) => setTimeout(resolve, 100))
  }, fw)
  return page
}
