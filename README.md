# Ocean UI

**Satu style guide untuk React, Vue dan Svelte.** Semua komponen [shadcn](https://ui.shadcn.com) dengan gaya [Kumo](https://github.com/cloudflare/kumo), diatur dari satu tempat.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/bandingkan-dark.png">
  <img src="docs/images/bandingkan-light.png" alt="Halaman Button di style guide: tombol yang sama di React, Vue dan Svelte">
</picture>

Tim yang memakai lebih dari satu framework biasanya merawat gaya yang sama berkali-kali. Di sini gaya ditulis sekali, lalu dikompilasi ke komponen shadcn milik tiap framework.

- **Lengkap.** 65 komponen di ketiga framework, termasuk [DataTable](#datatable), ditambah 6 komponen khusus Vue atau Svelte.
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
| Tindakan | `button` `button-group` `toggle` `toggle-group` `dropdown-menu` `context-menu` `command` |
| Formulir | `field` `form` (Vue) `label` `input` `input-group` `input-otp` `pin-input` (Vue) `number-field` (Vue) `textarea` `select` `native-select` `combobox` `tags-input` (Vue) `checkbox` `radio-group` `switch` `slider` `calendar` `range-calendar` (Vue, Svelte) |
| Tampilan data | `card` `table` `data-table` `chart` `item` `badge` `avatar` `carousel` `code-block` `kbd` `empty` |
| Umpan balik | `alert` `toast` `sonner` `progress` `spinner` `skeleton` `tooltip` |
| Lapisan | `dialog` `alert-dialog` `sheet` `drawer` `popover` `hover-card` |
| Navigasi | `sidebar` `navigation-menu` `menubar` `tabs` `breadcrumb` `pagination` `stepper` (Vue) |
| Tata letak | `accordion` `collapsible` `separator` `scroll-area` `resizable` `aspect-ratio` `direction` |
| Percakapan | `message` `bubble` `message-scroller` `attachment` `marker` `trace` `questionnaire` |

Nama framework dalam kurung berarti komponen itu hanya ada di sana, karena shadcn versi lain tidak punya padanannya. Halaman contohnya menyebutkan penggantinya.

Style guide juga memuat dua resep yang disusun dari komponen lain: Date Picker dan Typography.

Beberapa komponen tidak disediakan shadcn di semua framework, jadi ditulis di sini: `data-table` di ketiganya, `toast` dan `direction` di Vue dan Svelte, serta `combobox` di Svelte.

### DataTable

Tabel dengan urutan, pencarian, pilihan baris, halaman dan pengaturan kolom. Semua data dimuat sekaligus di browser. Dibangun di atas [TanStack Table](https://tanstack.com/table).

```tsx
import { DataTable, createDataTableColumnHelper } from "@/components/ui/data-table"

type Faktur = { id: string; pelanggan: string; total: number }

const kolom = createDataTableColumnHelper<Faktur>()
const columns = kolom.columns([
  kolom.accessor("id", { header: "Faktur" }),
  kolom.accessor("pelanggan", { header: "Pelanggan" }),
  kolom.accessor("total", { header: "Total", meta: { align: "end" } }),
])

export function DaftarFaktur({ data }: { data: Faktur[] }) {
  return <DataTable columns={columns} data={data} getRowId={(faktur) => faktur.id} selectable />
}
```

Kolom dan pengaturannya sama di Vue dan Svelte.

| Pengaturan | Bawaan | Fungsi |
| --- | --- | --- |
| `getRowId` | nomor urut | ID tetap tiap baris, agar pilihan tidak bergeser saat data berubah |
| `caption` | | Keterangan tabel untuk pembaca layar |
| `searchable` | `true` | Kotak pencarian |
| `selectable` | `false` | Kotak centang di tiap baris |
| `columnToggle` | `true` | Menu untuk menyembunyikan kolom |
| `pageSize` | `10` | Baris per halaman, atau `false` untuk menampilkan semuanya |
| `pageSizeOptions` | `[10, 20, 50]` | Pilihan baris per halaman |
| `defaultSorting` | `[]` | Urutan awal, misalnya `[{ id: "total", desc: true }]` |
| `loading` | `false` | Menampilkan kerangka selama data dimuat |
| `labels` | bahasa Inggris | Semua teks di tabel, untuk diterjemahkan |

Baris terpilih diterima lewat `onSelectionChange` di React dan Svelte, atau `@selection-change` di Vue. Tombol tambahan di samping pencarian dan isi saat data kosong diatur lewat `toolbar` dan `empty`: prop di React, slot di Vue, snippet di Svelte.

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
components          Komponen yang tidak disediakan shadcn, ditulis tangan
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
| `pnpm test:behavior` | Mencoba komponen interaktif dengan mouse dan papan ketik di ketiga framework. Syaratnya sama. |
| `pnpm sync --latest` | Mengambil versi shadcn terbaru |

### Menambah contoh

1. Tulis contoh yang sama di `apps/docs/src/demos/<nama>.tsx`, `.vue` dan `.svelte`. Untuk komponen khusus, cukup framework yang punya.
2. Daftarkan di [`apps/docs/src/data/components.ts`](apps/docs/src/data/components.ts).
3. Jalankan `pnpm build && pnpm test:parity`.

### Memperbarui shadcn

```bash
pnpm sync --latest
pnpm build && pnpm check && pnpm test:parity
```

Build berhenti dan menyebut penyebabnya kalau ada patch yang tidak cocok lagi dengan sumber baru, atau ada komponen baru yang belum tersedia di semua framework.

### Menerbitkan registry

Situs dan registry berupa file statis, jadi bisa ditaruh di hosting mana pun.

1. Ubah `registryUrl` di [`oceanui.config.json`](oceanui.config.json) menjadi alamat publik Anda, misalnya `https://ui.contoh.com/r`.
2. Jalankan `pnpm build`.
3. Unggah isi `apps/docs/dist`.

## Kredit

Dibangun dari [shadcn/ui](https://github.com/shadcn-ui/ui), [shadcn-vue](https://github.com/unovue/shadcn-vue), [shadcn-svelte](https://github.com/huntabyte/shadcn-svelte) dan [Cloudflare Kumo](https://github.com/cloudflare/kumo). Ocean UI tidak berafiliasi dengan proyek-proyek tersebut. Lisensinya ada di [NOTICE.md](NOTICE.md).
