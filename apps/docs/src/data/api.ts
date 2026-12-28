import type { Framework } from "../lib/frameworks"

type PerFramework = Record<Framework["id"], string>

/** What people ask first about a component with a state, and what it is called in each framework. */
const states: Record<string, { start: PerFramework; control: PerFramework; components: string[] }> = {
  open: {
    start: { react: "defaultOpen", vue: "default-open", svelte: "open" },
    control: { react: "open, onOpenChange", vue: "v-model:open", svelte: "bind:open" },
    components: ["alert-dialog", "collapsible", "dialog", "drawer", "dropdown-menu", "hover-card", "popover", "sheet", "tooltip"],
  },
  value: {
    start: { react: "defaultValue", vue: "default-value", svelte: "value" },
    control: { react: "value, onValueChange", vue: "v-model", svelte: "bind:value" },
    components: ["accordion", "combobox", "radio-group", "select", "slider", "tabs", "toggle-group"],
  },
  checked: {
    start: { react: "defaultChecked", vue: "default-value", svelte: "checked" },
    control: { react: "checked, onCheckedChange", vue: "v-model", svelte: "bind:checked" },
    components: ["checkbox", "switch"],
  },
  pressed: {
    start: { react: "defaultPressed", vue: "default-value", svelte: "pressed" },
    control: { react: "pressed, onPressedChange", vue: "v-model", svelte: "bind:pressed" },
    components: ["toggle"],
  },
  text: {
    start: { react: "defaultValue", vue: "default-value", svelte: "value" },
    control: { react: "value, onChange", vue: "v-model", svelte: "bind:value" },
    components: ["input", "textarea", "input-otp"],
  },
}

export const stateOf = (slug: string) => Object.values(states).find(({ components }) => components.includes(slug))

const libraries: Record<Framework["id"], { name: string; url: string; pages: Record<string, string> }> = {
  react: {
    name: "Base UI",
    url: "https://base-ui.com/react/components/",
    pages: { "context-menu": "context-menu", "dropdown-menu": "menu", "hover-card": "preview-card", "radio-group": "radio", sheet: "dialog" },
  },
  vue: { name: "Reka UI", url: "https://reka-ui.com/docs/components/", pages: { sheet: "dialog" } },
  svelte: { name: "Bits UI", url: "https://bits-ui.com/docs/components/", pages: { "hover-card": "link-preview", sheet: "dialog" } },
}
/** Components that are a thin layer over the same primitive in all three libraries. */
const primitives = [
  "accordion", "alert-dialog", "avatar", "checkbox", "collapsible", "combobox", "context-menu", "dialog", "dropdown-menu", "hover-card",
  "menubar", "navigation-menu", "popover", "progress", "radio-group", "scroll-area", "select", "separator", "sheet", "slider", "switch",
  "tabs", "toggle", "toggle-group", "tooltip",
]

/** Where the props are documented that a component only passes on. */
export function primitiveOf(framework: Framework, slug: string) {
  if (!primitives.includes(slug)) return undefined
  const { name, url, pages } = libraries[framework.id]
  return { name, href: url + (pages[slug] ?? slug) }
}

export const meanings: Record<string, string> = {
  align: "Rata ke sisi mana",
  collapsible: "Cara menciut",
  indicator: "Bentuk penanda warna",
  inset: "Beri ruang di kiri, sejajar dengan item yang punya ikon",
  isActive: "Tandai sebagai halaman yang sedang dibuka",
  lineNumbers: "Tampilkan nomor baris",
  open: "Terbuka atau tidak",
  orientation: "Arah susunan",
  ratio: "Lebar dibagi tinggi",
  showClear: "Tampilkan tombol kosongkan",
  showCloseButton: "Tampilkan tombol tutup",
  showIcon: "Tampilkan tempat ikon",
  showOnHover: "Tampil hanya saat kursor di atasnya",
  showRemove: "Tampilkan tombol hapus",
  showTrigger: "Tampilkan tombol pembuka daftar",
  side: "Muncul di sisi mana",
  size: "Ukuran",
  spacing: "Jarak antar tombol",
  startLine: "Nomor baris pertama",
  state: "Status unggahan",
  status: "Status langkah",
  variant: "Gaya tampilan",
  withHandle: "Tampilkan pegangan",
  wrap: "Lipat baris yang panjang",
}
