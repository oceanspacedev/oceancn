import react from '@astrojs/react'
import svelte from '@astrojs/svelte'
import vue from '@astrojs/vue'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

export default defineConfig({
  integrations: [react(), vue(), svelte()],
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
})
