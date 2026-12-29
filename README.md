# oceancn/ui

**shadcn/ui untuk React, Vue dan Svelte, dengan gaya [Kumo](https://kumo-ui.com).** 65 komponen yang nama, impor dan tampilannya sama di ketiga framework. Kodenya masuk ke proyek Anda dan bebas diubah.

**[Lihat semua komponen dan contohnya](https://oceanspacedev.github.io/oceancn/)**

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/beranda-dark.png">
  <img src="docs/images/beranda-light.png" alt="Beranda situs oceancn/ui: Button, Button Group, Input, Combobox, Select dan Input Group dalam beberapa keadaan">
</picture>

## Pakai dengan AI

Tempel ini sekali di Claude Code, Cursor, Codex, GitHub Copilot, Gemini CLI, atau AI lain yang bisa menjalankan perintah:

```text
Pakai oceancn/ui untuk semua tampilan di proyek ini. Jalankan `npx -y oceancn@latest ai` lalu ikuti panduannya.
```

Setelah itu cukup minta, misalnya "Buatkan halaman daftar pelanggan" atau "Ubah halaman pesanan yang lama supaya memakai oceancn/ui". AI-nya sudah tahu komponen yang ada, contoh kodenya untuk framework Anda, dan [aturan mainnya](skills/oceancn/SKILL.md). Berlaku untuk proyek yang sudah berjalan maupun folder kosong.

Panduannya tersimpan di `.agents/skills/oceancn` dan `.claude/skills/oceancn`. Simpan di Git supaya AI teman satu tim ikut tahu. Starter kit Laravel mengabaikan kedua folder itu di Git, jadi di sana tiap orang menjalankan `npx oceancn@latest ai` sekali.

## Pakai sendiri

1. Jalankan di folder proyek React, Vue atau Svelte Anda:

   ```bash
   npx oceancn@latest add button
   ```

   | Selain npm | Perintah |
   | --- | --- |
   | pnpm | `pnpm dlx oceancn@latest add button` |
   | Yarn | `yarn dlx oceancn@latest add button` (Yarn 1: pakai `npx`) |
   | Bun | `bunx oceancn@latest add button` |

2. Pakai. Impornya sama di ketiga framework:

   ```tsx
   import { Button } from "@/components/ui/button"

   <Button>Simpan</Button>
   ```

Itu saja. Perintahnya mengenali framework Anda dan menyiapkan yang belum ada: Tailwind CSS, alias `@/`, shadcn dan tema oceancn/ui. Tema mengganti warna, radius dan font proyek, dan hanya dipasang sekali. Di proyek Vite baru, CSS contoh bawaannya dipindahkan ke file `.contoh.css` karena menimpa tema.

| Setelah `oceancn@latest` | Fungsi |
| --- | --- |
| `add button card dialog` | Memasang beberapa komponen sekaligus |
| `add --all` | Memasang semua komponen |
| `add button --overwrite` | Mengganti komponen dengan versi terbaru |
| `docs select dialog` | Menampilkan contoh dan API untuk framework proyek Anda |
| `list` | Menampilkan semua nama komponen |
| `ai` | Memasang atau memperbarui panduan untuk AI |

Komponen yang sudah Anda ubah tidak ditimpa, kecuali dengan `--overwrite`.

Perlu [Node](https://nodejs.org) 22.12 atau lebih baru, atau [Bun](https://bun.sh). Penyiapan otomatis Tailwind dan alias berlaku untuk proyek Vite, SvelteKit dan Laravel. Untuk Next.js, Nuxt dan lainnya, siapkan Tailwind CSS 4 lebih dulu.

### Laravel

Berlaku untuk [starter kit](https://laravel.com/docs/starter-kits) React, Vue dan Svelte:

```bash
laravel new nama-proyek --vue
cd nama-proyek
npx oceancn@latest add button --overwrite
```

Starter kit membawa komponen shadcn dengan gaya lain. `--overwrite` mengganti semuanya sekaligus dan menyesuaikan halaman bawaannya: masuk, daftar, dashboard dan pengaturan. Setelah itu `add` dipakai seperti biasa.

Memakai Laravel tanpa starter kit? Pasang [Inertia](https://inertiajs.com) dengan React, Vue atau Svelte, lalu jalankan `add` tanpa `--overwrite`. Blade dan Livewire tidak didukung.

### Sudah memakai shadcn

Tampilan dan cara pakai komponen lamanya berbeda, jadi keduanya tidak dicampur. `add` berhenti sebelum mengubah apa pun dan menampilkan perintah untuk mengganti semuanya sekaligus. Simpan dulu pekerjaan Anda di Git, karena perubahan Anda sendiri di komponen lama ikut terganti.

Perlu Tailwind CSS 4. Proyek dengan versi 3 dinaikkan dulu dengan `npx @tailwindcss/upgrade`.

### Beda antar framework

Komponen, varian dan ukurannya sama. Yang berbeda hanya hal yang memang milik framework-nya:

| Keperluan | React | Vue | Svelte |
| --- | --- | --- | --- |
| Kelas CSS | `className` | `class` | `class` |
| Nilai awal | `defaultValue` | `default-value` | `value` |
| Nilai dari kode | `value`, `onValueChange` | `v-model` | `bind:value` |
| Buka dan tutup | `open`, `onOpenChange` | `v-model:open` | `bind:open` |
| Tombol sebagai pemicu | `render={<Button />}` | `as-child` | `class={buttonVariants()}` |
| Ikon | `PlusIcon` | `PhPlus` | `PlusIcon` |

Beberapa komponen masih diisi dengan cara yang berbeda karena pustaka di baliknya berbeda, terutama `calendar`, `chart`, `combobox` dan `pagination`. Contoh untuk tiap framework ada di halamannya.

## Komponen

| Kelompok | Komponen |
| --- | --- |
| Tindakan | `button` `button-group` `toggle` `toggle-group` `dropdown-menu` `context-menu` `command` |
| Formulir | `field` `label` `input` `input-group` `input-otp` `textarea` `select` `native-select` `combobox` `checkbox` `radio-group` `switch` `slider` `calendar` |
| Tampilan data | `card` `table` `data-table` `chart` `item` `badge` `avatar` `carousel` `code-block` `kbd` `empty` |
| Umpan balik | `alert` `toast` `sonner` `progress` `spinner` `skeleton` `tooltip` |
| Lapisan | `dialog` `alert-dialog` `sheet` `drawer` `popover` `hover-card` |
| Navigasi | `sidebar` `navigation-menu` `menubar` `tabs` `breadcrumb` `pagination` |
| Tata letak | `accordion` `collapsible` `separator` `scroll-area` `resizable` `aspect-ratio` `direction` |
| Percakapan | `message` `bubble` `message-scroller` `attachment` `marker` `trace` `questionnaire` |

Situsnya juga memuat dua resep yang disusun dari komponen lain: Date Picker dan Typography.

Beberapa komponen tidak disediakan shadcn di semua framework, jadi ditulis di sini: `data-table` di ketiganya, `toast` dan `direction` di Vue dan Svelte, serta `combobox` di Svelte. `combobox` di Vue juga ditulis ulang supaya cara pakainya sama.

### DataTable

Tabel dengan urutan, pencarian, pilihan baris, halaman dan pengaturan kolom. Semua data dimuat sekaligus di browser. Dibangun di atas [TanStack Table](https://tanstack.com/table).

```tsx
import { DataTable } from "@/components/ui/data-table"

<DataTable
  data={faktur}
  columns={[
    { accessorKey: "id", header: "Faktur" },
    { accessorKey: "pelanggan", header: "Pelanggan" },
    { accessorKey: "total", header: "Total", meta: { align: "end" } },
  ]}
/>
```

Kolom dan pengaturannya sama di Vue dan Svelte. Semua pengaturan di bawah ini opsional.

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
| [`motion.css`](packages/styles/motion.css) | Kurva gerak, sorotan yang meluncur, dan aturan untuk orang yang mengurangi gerakan |
| [`components.css`](packages/styles/components.css) | Gaya tiap komponen, ditulis dengan `@apply` |
| [`patches.json`](packages/styles/patches.json) | Perbaikan kode shadcn yang tidak bisa dijangkau lewat gaya |

Selama `pnpm dev` berjalan, perubahan langsung terlihat di ketiga framework.

**Mengganti warna merek:** ubah `--primary`, `--ring`, `--link`, `--sidebar-primary`, `--sidebar-ring` dan `--chart-1` di `tokens.css`, masing-masing di `:root` (terang) dan `.dark` (gelap). Lalu jalankan `pnpm test` untuk memeriksa kontrasnya.

**Mengubah rasa geraknya:** ubah `--ease-smooth` di `motion.css`. Durasinya ada di tiap komponen, di `components.css`.

## Cara kerja

Gaya ditulis sekali, lalu dikompilasi ke komponen shadcn milik tiap framework. Hasilnya komponen asli, bukan web component atau pembungkus.

| | React | Vue | Svelte |
| --- | --- | --- | --- |
| Sumber komponen | [shadcn/ui](https://ui.shadcn.com) | [shadcn-vue](https://www.shadcn-vue.com) | [shadcn-svelte](https://www.shadcn-svelte.com) |
| Perilaku | Base UI | Reka UI | Bits UI |
| Ikon | Phosphor | Phosphor | Phosphor |

```mermaid
flowchart LR
  A["Sumber shadcn<br/>React, Vue, Svelte"] --> C["scripts/build.mjs"]
  B["packages/styles<br/>satu gaya"] --> C
  C --> D["packages/react, vue, svelte"]
  C --> E["Registry untuk CLI shadcn"]
  D --> F["Situs"]
```

Supaya ketiganya tetap sejajar, ini diperiksa otomatis:

- **Isinya.** Build berhenti kalau ada komponen yang belum ada di ketiga framework.
- **Tampilannya.** Setiap demo dan contoh di Vue dan Svelte dibandingkan dengan React lewat tangkapan layar, di tema terang dan gelap.
- **Perilakunya.** Komponen interaktif dicoba dengan mouse dan papan ketik di ketiganya.
- **Kontrasnya.** Warna teks utama diuji terhadap standar WCAG AA.

Ketiga versi shadcn memakai kelas penanda yang sama, misalnya `cn-button`. Build mengganti penanda itu dengan kelas Tailwind dari `components.css`. Penanda yang tidak diatur di sana memakai gaya bawaan shadcn.

```
packages/styles     Gaya. Satu-satunya paket yang diedit.
components          Komponen yang ditulis di sini, bukan dari shadcn
cli                 Perintah untuk memasang komponen
skills              Panduan untuk AI
packages/react      Hasil build, jangan diedit
packages/vue        Hasil build, jangan diedit
packages/svelte     Hasil build, jangan diedit
apps/docs           Situs, contoh dan registry
upstream            Salinan sumber shadcn dengan versi terkunci
scripts             Build, sinkronisasi dan tes
```

## Pengembangan

Perlu [Node](https://nodejs.org) 22.18 atau lebih baru dan [pnpm](https://pnpm.io).

```bash
git clone https://github.com/oceanspacedev/oceancn.git
cd oceancn
pnpm install
pnpm dev
```

Buka http://localhost:4321. Pilih React, Vue atau Svelte di atas kodenya.

| Perintah | Fungsi |
| --- | --- |
| `pnpm dev` | Menjalankan situs dan memantau perubahan gaya |
| `pnpm build:style` | Mengompilasi gaya ke ketiga framework |
| `pnpm build` | Mengompilasi gaya dan membangun situs ke `apps/docs/dist` |
| `pnpm check` | Memeriksa hasil build, tes, kontras warna dan tipe |
| `pnpm test:parity` | Membandingkan tampilan ketiga framework. Jalankan `pnpm build` dulu. Perlu Google Chrome. |
| `pnpm test:behavior` | Mencoba komponen interaktif dengan mouse dan papan ketik di ketiga framework. Syaratnya sama. |
| `pnpm test:motion` | Merekam apa yang bergerak, lalu memastikan gerakannya sama di ketiga framework. Syaratnya sama. |
| `pnpm sync --latest` | Mengambil versi shadcn terbaru |

### Menambah contoh

Contoh varian ditulis satu kali di `apps/docs/src/examples/<komponen>.md`, lalu build menghasilkan versi React, Vue dan Svelte-nya:

````md
## Ukuran

```html
<div class="flex items-center gap-2">
  <Button size="sm">Kecil</Button>
  <Button>Standar</Button>
</div>
```
````

Aturan penulisannya ada di awal [`scripts/lib/examples.mjs`](scripts/lib/examples.mjs). Tabel di bagian Referensi API dibuat dari kode komponennya, jadi tidak perlu ditulis.

Demo utama di atas halaman ditulis per framework di `apps/docs/src/demos`, dan daftar halamannya ada di [`apps/docs/src/data/components.ts`](apps/docs/src/data/components.ts). Contoh di beranda ada di `apps/docs/src/showcase`, cukup dalam React karena tampilannya sama di ketiganya. Setelah selesai, jalankan `pnpm build && pnpm test:parity`.

### Mengubah panduan untuk AI

Aturan mainnya ditulis di [`skills/oceancn/SKILL.md`](skills/oceancn/SKILL.md). Daftar komponen di dalamnya, halaman untuk `oceancn docs`, dan `llms.txt` dibuat oleh `pnpm build:style` dari contoh dan API yang sama dengan situsnya. Tes memastikan setiap komponen, bagian dan warna yang disebut memang ada.

### Memperbarui shadcn

```bash
pnpm sync --latest
pnpm build && pnpm check && pnpm test:parity
```

Build berhenti dan menyebut penyebabnya kalau ada patch yang tidak cocok lagi dengan sumber baru, atau ada komponen baru yang belum tersedia di ketiga framework. Tulis versi yang belum ada di `components/`, atau masukkan namanya ke `exclude` di [`oceancn.config.json`](oceancn.config.json).

### Merilis perubahan

Komponen diambil langsung dari cabang `main` di GitHub, jadi perubahan terbit begitu masuk ke `main`. Jalankan `pnpm build:style` dan ikutkan hasilnya di commit. Situsnya ikut diterbitkan ke GitHub Pages.

Perintah pemasangnya ada di [`cli/`](cli) dan terbit di npm sebagai `oceancn`. Paket itu hanya mengambil komponen dari `main`, jadi cukup diterbitkan ulang kalau isi `cli/` berubah: naikkan `version` di [`cli/package.json`](cli/package.json), lalu

```bash
cd cli && npm publish
```

Yarn 4 baru mau memakai versi yang umurnya sudah satu hari.

Untuk mencoba registry sebelum terbit, biarkan server ini berjalan:

```bash
OCEANCN_REGISTRY_URL=http://localhost:4321/r pnpm dev
```

Lalu di proyek percobaan, dengan `../oceancn` sebagai letak repo ini:

```bash
OCEANCN_REGISTRY_URL=http://localhost:4321/r node ../oceancn/cli/oceancn.mjs add button
```

Setelah selesai, jalankan `pnpm build:style` untuk mengembalikan alamat aslinya.

## Kredit

Dibangun dari [shadcn/ui](https://github.com/shadcn-ui/ui), [shadcn-vue](https://github.com/unovue/shadcn-vue), [shadcn-svelte](https://github.com/huntabyte/shadcn-svelte) dan [Cloudflare Kumo](https://github.com/cloudflare/kumo), dengan gerakan yang dipelajari dari [affectUI](https://github.com/flohoeller/affectui). oceancn/ui tidak berafiliasi dengan proyek-proyek tersebut. Lisensinya ada di [NOTICE.md](NOTICE.md).
