import react from '@astrojs/react'
import svelte from '@astrojs/svelte'
import vue from '@astrojs/vue'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

// GitHub Pages serves the site from a folder, everything else from the root.
const base = process.env.SITE_BASE || '/'

/** Demos write "/ombak.svg", as people would in their own project. */
const publicFiles = {
  name: 'public-files-in-demos',
  enforce: 'pre',
  transform: (code, id) => (/\/src\/demos\//.test(id) && !id.includes('?raw') ? code.replaceAll('"/ombak.svg"', `"${base.replace(/\/$/, '')}/ombak.svg"`) : undefined),
}

export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base,
  integrations: [react(), vue(), svelte()],
  devToolbar: { enabled: false },
  compressHTML: true, // the default drops the space between a word and a link on the next line
  vite: {
    plugins: [publicFiles, tailwindcss()],
    // Find every package the demos use at the start. Otherwise opening a page can make those opened before it fail.
    optimizeDeps: { entries: ['src/demos/*', 'src/generated/examples/*'] },
  },
})
