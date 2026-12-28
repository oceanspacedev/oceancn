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
- **Satu perintah.** Komponen dan semua yang dibutuhkannya dipasang sekaligus, dan kodenya masuk ke proyek Anda.
- **Teks mudah dibaca.** Warna teks utama diuji terhadap standar kontras WCAG AA.

| | React | Vue | Svelte |
| --- | --- | --- | --- |
| Sumber komponen | [shadcn/ui](https://ui.shadcn.com) | [shadcn-vue](https://www.shadcn-vue.com) | [shadcn-svelte](https://www.shadcn-svelte.com) |
| Perilaku | Base UI | Reka UI | Bits UI |
| Ikon | Phosphor | Phosphor | Phosphor |

## Pakai di proyek Anda

Jalankan di folder proyek React, Vue atau Svelte Anda:

```bash
curl -fsSL https://raw.githubusercontent.com/oceanspacedev/oceanui/main/cli/oceanui.mjs | node - add button
```

Lalu pakai:

```tsx
import { Button } from "@/components/ui/button"

<Button>Simpan</Button>
```

Itu saja. Perintahnya mengenali framework Anda dan menyiapkan yang belum ada: Tailwind CSS, alias `@/`, shadcn dan tema Ocean UI. Tema mengganti warna, radius dan font proyek, dan hanya dipasang sekali. Di proyek Vite baru, CSS contoh bawaannya dipindahkan ke file `.contoh.css` karena menimpa tema.

| Setelah `node -` | Fungsi |
| --- | --- |
| `add button card dialog` | Memasang beberapa komponen sekaligus |
| `add --all` | Memasang semua komponen |
| `add button --overwrite` | Mengganti komponen dengan versi terbaru |
| `list` | Menampilkan semua nama komponen |

Komponen yang sudah Anda ubah tidak ditimpa, kecuali dengan `--overwrite`.

Di Svelte, impornya `#lib/components/ui/button/index.js`, atau `$lib/…` untuk SvelteKit 2. Perlu [Node](https://nodejs.org) 22.12 atau lebih baru. Penyiapan otomatis Tailwind dan alias berlaku untuk proyek Vite dan SvelteKit. Untuk Next.js, Nuxt dan lainnya, siapkan Tailwind CSS 4 lebih dulu.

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
cli                 Perintah untuk memasang komponen
packages/react      Hasil build, jangan diedit
packages/vue        Hasil build, jangan diedit
packages/svelte     Hasil build, jangan diedit
apps/docs           Situs style guide dan registry
upstream            Salinan sumber shadcn dengan versi terkunci
scripts             Build, sinkronisasi dan tes
```

## Pengembangan

Perlu [Node](https://nodejs.org) 22.12 atau lebih baru dan [pnpm](https://pnpm.io).

```bash
git clone https://github.com/oceanspacedev/oceanui.git
cd oceanui
pnpm install
pnpm dev
```

Buka http://localhost:4321. Pilih framework di kanan atas, atau **Bandingkan** untuk melihat ketiganya sekaligus.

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

### Merilis perubahan

Komponen diambil langsung dari cabang `main` di GitHub, jadi perubahan terbit begitu masuk ke `main`. Jalankan `pnpm build:style` dan ikutkan hasilnya di commit.

Untuk mencoba registry sebelum terbit, biarkan server ini berjalan:

```bash
OCEANUI_REGISTRY_URL=http://localhost:4321/r pnpm dev
```

Lalu di proyek percobaan, dengan `../oceanui` sebagai letak repo ini:

```bash
OCEANUI_REGISTRY_URL=http://localhost:4321/r node ../oceanui/cli/oceanui.mjs add button
```

Setelah selesai, jalankan `pnpm build:style` untuk mengembalikan alamat aslinya.

## Kredit

Dibangun dari [shadcn/ui](https://github.com/shadcn-ui/ui), [shadcn-vue](https://github.com/unovue/shadcn-vue), [shadcn-svelte](https://github.com/huntabyte/shadcn-svelte) dan [Cloudflare Kumo](https://github.com/cloudflare/kumo). Ocean UI tidak berafiliasi dengan proyek-proyek tersebut. Lisensinya ada di [NOTICE.md](NOTICE.md).
