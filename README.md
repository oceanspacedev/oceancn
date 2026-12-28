# Ocean UI

**Satu style guide untuk React, Vue dan Svelte.** 54 komponen [shadcn](https://ui.shadcn.com) dengan gaya [Kumo](https://github.com/cloudflare/kumo), diatur dari satu tempat.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/bandingkan-dark.png">
  <img src="docs/images/bandingkan-light.png" alt="Halaman Button di style guide: tombol yang sama di React, Vue dan Svelte">
</picture>

Tim yang memakai lebih dari satu framework biasanya merawat gaya yang sama berkali-kali. Di sini gaya ditulis sekali, lalu dikompilasi ke komponen shadcn milik tiap framework.

- **Tampilan sama.** Vue dan Svelte dibandingkan dengan React lewat tangkapan layar, di tema terang dan gelap.
- **Komponen asli tiap framework.** Bukan web component atau pembungkus, jadi cara pakainya sama seperti shadcn biasa.
- **Kode jadi milik Anda.** Komponen dipasang lewat CLI shadcn dan masuk ke proyek Anda.
- **Teks mudah dibaca.** Warna teks utama diuji terhadap standar kontras WCAG AA.

| | React | Vue | Svelte |
| --- | --- | --- | --- |
| Sumber komponen | [shadcn/ui](https://ui.shadcn.com) | [shadcn-vue](https://www.shadcn-vue.com) | [shadcn-svelte](https://www.shadcn-svelte.com) |
| Perilaku | Base UI | Reka UI | Bits UI |
| Ikon | Phosphor | Phosphor | Phosphor |

## Mulai

Perlu [Node](https://nodejs.org) 22.12 atau lebih baru dan [pnpm](https://pnpm.io).

```bash
git clone https://github.com/oceanspacedev/oceanui.git
cd oceanui
pnpm install
pnpm dev
```

Buka http://localhost:4321. Pilih framework di kanan atas, atau **Bandingkan** untuk melihat ketiganya sekaligus.

## Pakai di proyek Anda

> [!NOTE]
> Registry belum tersedia online. Biarkan `pnpm dev` berjalan selama memasang komponen, atau [terbitkan registry sendiri](#menerbitkan-registry).

Proyek Anda perlu Tailwind CSS 4. Lewati `init` kalau sudah ada `components.json`. Tema cukup dipasang sekali, dan akan mengganti warna, radius dan font bawaan shadcn.

<details open>
<summary><strong>React</strong></summary>

```bash
npx shadcn@latest init -b base
npx shadcn@latest add http://localhost:4321/r/react/theme.json
npx shadcn@latest add http://localhost:4321/r/react/button.json
```

```tsx
import { Button } from "@/components/ui/button"

export function Simpan() {
  return <Button>Simpan</Button>
}
```

</details>

<details>
<summary><strong>Vue</strong></summary>

```bash
npx shadcn-vue@latest init
npx shadcn-vue@latest add http://localhost:4321/r/vue/theme.json
npx shadcn-vue@latest add http://localhost:4321/r/vue/button.json
```

```vue
<script setup lang="ts">
import { Button } from "@/components/ui/button"
</script>

<template>
  <Button>Simpan</Button>
</template>
```

</details>

<details>
<summary><strong>Svelte</strong></summary>

```bash
npx shadcn-svelte@latest init
npx shadcn-svelte@latest add http://localhost:4321/r/svelte/theme.json
npx shadcn-svelte@latest add http://localhost:4321/r/svelte/button.json
```

```svelte
<script lang="ts">
  import { Button } from "$lib/components/ui/button/index.js"
</script>

<Button>Simpan</Button>
```

</details>

Untuk komponen lain, ganti `button` dengan nama dari daftar di bawah.

## Komponen

| Kelompok | Komponen |
| --- | --- |
| Tindakan | `button` `button-group` `dropdown-menu` `toggle-group` `toggle`\* `context-menu`\* `command`\* |
| Formulir | `field` `input` `input-group` `textarea` `select` `checkbox` `radio-group` `switch` `slider` `label`\* `native-select`\* `input-otp`\* `calendar`\* |
| Tampilan data | `card` `table` `badge` `avatar` `accordion` `empty` `item`\* `chart`\* `carousel`\* `code-block`\* `collapsible`\* `kbd`\* |
| Umpan balik | `alert` `progress` `skeleton` `tooltip` `sonner`\* `spinner`\* |
| Lapisan | `dialog` `alert-dialog` `sheet` `popover` `drawer`\* `hover-card`\* |
| Navigasi | `tabs` `breadcrumb` `pagination` `sidebar`\* `navigation-menu`\* `menubar`\* |
| Tata letak | `separator`\* `scroll-area`\* `resizable`\* `aspect-ratio`\* |

\* Bisa dipasang, tetapi belum punya halaman contoh dan belum masuk uji kesamaan tampilan.

Komponen yang tidak tersedia di ketiga framework, seperti `combobox` dan `stepper`, tidak disertakan.

## Mengubah gaya

Semua gaya ada di `packages/styles`:

| File | Isi |
| --- | --- |
| [`tokens.css`](packages/styles/tokens.css) | Warna, radius dan font |
| [`components.css`](packages/styles/components.css) | Gaya tiap komponen, ditulis dengan `@apply` |
| [`patches.json`](packages/styles/patches.json) | Perbaikan kode shadcn yang tidak bisa dijangkau lewat gaya |

Selama `pnpm dev` berjalan, perubahan langsung terlihat di ketiga framework.

**Mengganti warna merek:** ubah `--primary`, `--ring`, `--link`, `--sidebar-primary`, `--sidebar-ring` dan `--chart-1` di `tokens.css`, masing-masing di `:root` (terang) dan `.dark` (gelap). Lalu jalankan `pnpm test` untuk memeriksa kontrasnya.

## Cara kerja

```mermaid
flowchart LR
  A["Sumber shadcn<br/>React, Vue, Svelte"] --> C["scripts/build.mjs"]
  B["packages/styles<br/>satu gaya"] --> C
  C --> D["packages/react, vue, svelte"]
  C --> E["Registry untuk CLI shadcn"]
  D --> F["Style guide"]
```

Ketiga versi shadcn memakai kelas penanda yang sama, misalnya `cn-button`. Build mengganti penanda itu dengan kelas Tailwind dari `components.css`. Penanda yang tidak diatur di sana memakai gaya bawaan shadcn.

```
packages/styles     Gaya. Satu-satunya paket yang diedit.
packages/react      Hasil build, jangan diedit
packages/vue        Hasil build, jangan diedit
packages/svelte     Hasil build, jangan diedit
apps/docs           Situs style guide dan registry
upstream            Salinan sumber shadcn dengan versi terkunci
scripts             Build, sinkronisasi dan tes
```

## Pengembangan

| Perintah | Fungsi |
| --- | --- |
| `pnpm dev` | Menjalankan style guide dan memantau perubahan gaya |
| `pnpm build:style` | Mengompilasi gaya ke ketiga framework |
| `pnpm build` | Mengompilasi gaya dan membangun situs ke `apps/docs/dist` |
| `pnpm check` | Memeriksa hasil build, tes, kontras warna dan tipe |
| `pnpm test:parity` | Membandingkan tampilan ketiga framework. Jalankan `pnpm build` dulu. Perlu Google Chrome. |
| `pnpm sync --latest` | Mengambil versi shadcn terbaru |

### Menambah contoh

1. Tulis contoh yang sama di `apps/docs/src/demos/<nama>.tsx`, `.vue` dan `.svelte`.
2. Daftarkan di [`apps/docs/src/data/components.ts`](apps/docs/src/data/components.ts).
3. Jalankan `pnpm build && pnpm test:parity`.

### Memperbarui shadcn

```bash
pnpm sync --latest
pnpm build && pnpm check && pnpm test:parity
```

Build berhenti dan menyebut penyebabnya kalau ada patch yang tidak cocok lagi dengan sumber baru.

### Menerbitkan registry

Situs dan registry berupa file statis, jadi bisa ditaruh di hosting mana pun.

1. Ubah `registryUrl` di [`oceanui.config.json`](oceanui.config.json) menjadi alamat publik Anda, misalnya `https://ui.contoh.com/r`.
2. Jalankan `pnpm build`.
3. Unggah isi `apps/docs/dist`.

## Kredit

Dibangun dari [shadcn/ui](https://github.com/shadcn-ui/ui), [shadcn-vue](https://github.com/unovue/shadcn-vue), [shadcn-svelte](https://github.com/huntabyte/shadcn-svelte) dan [Cloudflare Kumo](https://github.com/cloudflare/kumo). Ocean UI tidak berafiliasi dengan proyek-proyek tersebut. Lisensinya ada di [NOTICE.md](NOTICE.md).
