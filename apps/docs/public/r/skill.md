---
name: oceancn
description: Panduan oceancn/ui, komponen tampilan yang dipakai proyek ini (React, Vue atau Svelte). Baca sebelum membuat, mengubah atau merapikan tampilan apa pun, juga kalau oceancn tidak disebut - halaman, formulir, tabel, dialog, menu, dashboard, warna, ikon. Use for all UI work in this project - pages, forms, tables, dialogs, navigation, styling - and for moving existing UI to oceancn/ui.
---

# oceancn/ui

Komponen shadcn dengan gaya Kumo. Nama, impor dan tampilannya sama di React, Vue dan Svelte. Kodenya disalin ke proyek, biasanya di `src/components/ui`, atau `resources/js/components/ui` di Laravel.

## Cara kerja

1. **Kenali proyeknya.** Framework ada di `package.json`, alias impor dan CSS utama ada di `components.json`, dan komponen yang sudah terpasang ada di folder `components/ui`. Belum ada `components.json`? Perintah `add` menyiapkannya.
2. **Pilih komponen** dari daftar di bawah.
3. **Baca contohnya sebelum menulis kode.** Hasilnya khusus untuk framework proyek ini:

   ```bash
   npx -y oceancn@latest docs data-table dialog field
   ```

   Jangan menulis dari ingatan tentang shadcn. Banyak props dan susunannya berbeda.
4. **Pasang yang belum ada.** Bisa beberapa sekaligus:

   ```bash
   npx -y oceancn@latest add data-table dialog field
   ```

5. **Tulis tampilannya**, lalu jalankan pemeriksaan di bagian akhir.

Belum ada permintaan khusus? Pasang `button` supaya proyeknya siap, lalu tanyakan apa yang ingin dibuat.

## Aturan main

**Komponen**

- Pakai komponen oceancn sebelum menulis elemen sendiri. Tidak ada `<button>`, `<input>`, `<select>`, `<table>` atau kotak bergaya buatan sendiri kalau komponennya ada.
- Pasang hanya lewat `oceancn`. `shadcn add` memberi gaya yang berbeda.
- Atur tampilan lewat `variant` dan `size`. Kelas tambahan hanya untuk tata letak: lebar, jarak, posisi.
- Jangan mengubah isi `components/ui` untuk satu halaman. Buat komponen baru yang memakainya.
- Jangan memakai `--overwrite` tanpa izin. Itu menghapus perubahan orang. Satu pengecualian ada di bagian berikutnya.

**Tampilan**

- Satu tombol utama (`default`) per bagian. Lainnya `secondary`, `outline` atau `ghost`.
- Hanya warna dari tabel di bawah. Tidak ada `bg-blue-500`, `#0f62fe`, atau `dark:` untuk warna: mode gelap sudah diatur variabelnya.
- Isi memakai `text-sm`, petunjuk `text-[13px] text-muted-foreground`, judul halaman `text-2xl font-semibold tracking-tight`, judul bagian `text-base font-semibold`.
- Jarak antar elemen dengan `flex` atau `grid` dan `gap-*`, bukan `space-y-*` atau margin satu per satu.
- Sudut `rounded-lg` untuk kotak, `rounded-xl` untuk lapisan. Jangan menambah bayangan, gradasi atau animasi sendiri. Komponennya sudah punya.
- Ikon dari Phosphor. Di dalam tombol beri `data-icon="inline-start"` atau `data-icon="inline-end"`, tanpa kelas ukuran.

**Perilaku**

- Setiap isian ada di dalam `Field` dengan `FieldLabel`. Kesalahan: `data-invalid` di `Field`, `aria-invalid` di isiannya, dan `FieldError` yang menjelaskan cara memperbaikinya.
- Tombol yang mengirim formulir selalu ditulis `type="submit"`. Di React dan Svelte, `Button` tanpa itu tidak mengirim apa pun, tanpa error.
- Tombol yang hanya berisi ikon wajib punya `aria-label`. `Dialog`, `Sheet` dan `Drawer` wajib punya judul.
- Tindakan yang tidak bisa dibatalkan dikonfirmasi dengan `AlertDialog` dan tombol `destructive`.
- Buat juga keadaan selain "ada isinya": memuat (`Skeleton` atau `Spinner`), kosong (`Empty` dengan langkah berikutnya), gagal (`Alert`), berhasil (`toast`, dengan satu `<Toaster />` di akar aplikasi).
- Tulisan di layar mengikuti bahasa yang sudah dipakai proyek.

## Proyek yang sudah memakai shadcn

`add` berhenti kalau proyeknya punya komponen shadcn dengan gaya lain, misalnya bawaan starter kit Laravel. Keduanya tidak dicampur. Perintah dengan `--overwrite` yang ditampilkannya mengganti semua komponen lama sekaligus dan menyesuaikan halaman yang memakainya.

- Proyeknya baru dibuat, atau `git status` bersih: jalankan. Versi lamanya tetap ada di git.
- Ada perubahan yang belum di-commit: tanya dulu.

Setelah itu jalankan pemeriksaan yang ditampilkannya dan perbaiki yang tersisa. Halaman lama tidak perlu dirapikan lagi kalau tidak diminta. Ikon Lucide di sana juga boleh tetap, cukup samakan di file yang memang Anda ubah. Di React komponen lama memakai Radix dan yang baru Base UI: `asChild` menjadi `render`, `onSelect` di item menu menjadi `onClick`, dan `DropdownMenuLabel` harus ada di dalam `DropdownMenuGroup`.

## Laravel

Komponennya untuk halaman Inertia dengan React, Vue atau Svelte, bukan untuk Blade atau Livewire. Halaman ada di `resources/js/pages`.

- **Data** dikirim controller lewat `Inertia::render`, bukan diambil sendiri di halaman. `DataTable` memuat semua baris di browser. Kalau datanya ribuan, pakai `paginate()` di server dengan `Table` dan `Pagination`.
- **Formulir** memakai `<Form>` atau `useForm` dari Inertia, dan divalidasi di server. Isi `errors` ditampilkan lewat `data-invalid`, `aria-invalid` dan `FieldError`. Matikan tombolnya selama `processing`.
- **Tautan** memakai `Link` dari Inertia. Sebagai tombol: `buttonVariants()` di kelasnya. Di dalam komponen lain: `render={<Link href={…} />}` di React, `as-child` di Vue, `{#snippet child({ props })}<Link {...props}>` di Svelte.
- **Alamat** diambil dari `@/routes` dan `@/actions` kalau proyeknya memakai Wayfinder, bukan ditulis tangan.
- **Pesan berhasil:** starter kit sudah memasang `sonner`. Kirim dari controller dengan `Inertia::flash("toast", ["type" => "success", "message" => "…"])`, dan jangan memasang `toast` di sampingnya.
- **Halaman baru** didaftarkan juga di menu, di `resources/js/components` pada file sidebar aplikasinya.

Starter kit mengabaikan `.agents` dan `.claude` di git. Rekan satu tim menjalankan `npx -y oceancn@latest ai` sekali untuk mendapat panduan ini.

## Beda antar framework

| Keperluan | React | Vue | Svelte |
| --- | --- | --- | --- |
| Kelas CSS | `className` | `class` | `class` |
| Nilai awal | `defaultValue` | `default-value` | `value` |
| Nilai dari kode | `value`, `onValueChange` | `v-model` | `bind:value` |
| Buka dan tutup | `open`, `onOpenChange` | `v-model:open` | `bind:open` |
| Tombol sebagai pemicu | `<DialogTrigger render={<Button />}>` | `<DialogTrigger as-child><Button>` | `<DialogTrigger class={buttonVariants()}>` |
| Tautan bergaya tombol | `<a className={buttonVariants()}>` | `<a :class="buttonVariants()">` | `<a class={buttonVariants()}>` |
| Jenis pesan `toast.add({ … })` | `type: "success"` | `status: "success"` | `type: "success"` |
| Ikon | `import { PlusIcon } from "@phosphor-icons/react"` | `import { PhPlus } from "@phosphor-icons/vue"` | `import PlusIcon from "phosphor-svelte/lib/PlusIcon"` |

React memakai Base UI, jadi `asChild` tidak ada. Impornya sama di ketiganya: `import { Button } from "@/components/ui/button"`. Kalau `components.json` memakai alias lain, ikuti itu.

## Warna

Semuanya kelas Tailwind, misalnya `bg-card` atau `text-muted-foreground`.

| Untuk | Kelas |
| --- | --- |
| Halaman, kotak, lapisan | `bg-background` `bg-card` `bg-popover` |
| Area yang sedikit berbeda | `bg-elevated` `bg-recessed` `bg-accent` |
| Teks utama, pendamping, tautan | `text-foreground` `text-muted-foreground` `text-link` |
| Garis tepi, pemisah tipis | `border-border` `border-hairline` |
| Status: latar dan tulisan di atasnya | `bg-success-tint text-success-text`, begitu juga `info`, `warning`, `destructive` |
| Grafik | `var(--chart-1)` sampai `var(--chart-5)` |

Mode gelap aktif lewat kelas `dark` di `<html>`. Di proyek baru belum ada yang memasangnya, jadi ikuti pengaturan perangkat lewat skrip ini di `<head>`. Di proyek lama, pasang hanya kalau diminta, karena halaman yang belum dipindahkan bisa jadi tidak terbaca:

```html
<script>document.documentElement.classList.toggle("dark", matchMedia("(prefers-color-scheme: dark)").matches)</script>
```

Ingin warna merek sendiri? Ubah `--primary` dan `--radius` di CSS utama, di `:root` dan `.dark`. Semua komponen ikut berubah.

## Susunan yang biasa dipakai

- **Aplikasi:** `Sidebar` di kiri, isi di `SidebarInset`. Di atasnya judul halaman, dan satu tombol utama di kanan.
- **Daftar data:** `DataTable`. Pencarian, pengurutan, pilihan baris dan halaman sudah ada di dalamnya, jadi jangan dibuat ulang. Status memakai `Badge`.
- **Formulir:** `FieldGroup` di dalam `Card`, paling lebar `max-w-lg`. Isian pendek di `Dialog`, yang panjang di halaman atau `Sheet`.
- **Pengaturan:** satu `Card` per topik, `Field orientation="horizontal"` untuk `Switch`.
- **Ringkasan angka:** deretan `Card` dengan nama angkanya di `CardDescription` dan angkanya di `<CardTitle class="text-2xl tabular-nums">`. Jangan `size="sm"`, itu mengecilkan judulnya. Grafik di dalam `ChartContainer`.
- **Percakapan:** `MessageScroller`, `Message` dan `Bubble`. Langkah yang dikerjakan AI memakai `Trace`.

## Komponen

<!-- komponen:mulai (diisi scripts/build.mjs) -->

**Tindakan**

- `button`: Memicu sebuah tindakan. Pakai satu tombol utama per bagian.
- `button-group`: Menyatukan beberapa tombol yang saling terkait.
- `toggle`: Tombol yang bisa dinyalakan dan dimatikan.
- `toggle-group`: Sekelompok tombol yang bisa dinyalakan dan dimatikan.
- `dropdown-menu`: Daftar tindakan yang muncul dari sebuah tombol.
- `context-menu`: Daftar tindakan yang muncul lewat klik kanan.
- `command`: Mencari halaman atau tindakan lewat papan ketik.

**Formulir**

- `field`: Menyatukan label, input, petunjuk dan pesan kesalahan.
- `label`: Nama untuk sebuah isian.
- `input`: Isian teks satu baris.
- `input-group`: Input dengan ikon, teks atau tombol di dalamnya.
- `input-otp`: Isian kode sekali pakai, satu kotak per angka.
- `textarea`: Isian teks beberapa baris.
- `select`: Memilih satu nilai dari sebuah daftar.
- `native-select`: Select bawaan browser, cocok untuk ponsel.
- `combobox`: Memilih dari daftar panjang sambil mengetik.
- `checkbox`: Memilih beberapa opsi, atau menyetujui sesuatu.
- `radio-group`: Memilih tepat satu dari beberapa opsi.
- `switch`: Menyalakan pengaturan yang langsung berlaku.
- `slider`: Memilih nilai dalam sebuah rentang.
- `calendar`: Memilih tanggal dari kalender bulanan.
- `date-picker`: Kalender di dalam popover. Resep dari Popover dan Calendar.

**Tampilan data**

- `card`: Wadah untuk satu topik atau satu objek.
- `table`: Data dalam baris dan kolom.
- `data-table`: Tabel dengan pencarian, pengurutan, pilihan baris dan halaman.
- `chart`: Grafik dengan warna, legenda dan tooltip yang seragam.
- `item`: Satu baris berisi ikon, teks dan tindakan.
- `badge`: Label pendek untuk status atau kategori.
- `avatar`: Foto atau inisial seseorang.
- `carousel`: Deretan konten yang bisa digeser.
- `code-block`: Potongan kode dengan pewarnaan dan tombol salin.
- `kbd`: Tombol papan ketik.
- `empty`: Keadaan kosong, beserta langkah berikutnya.
- `typography`: Gaya judul, paragraf, kutipan dan daftar. Hanya kelas Tailwind, tanpa komponen.

**Umpan balik**

- `alert`: Pesan penting di dalam halaman.
- `toast`: Pesan singkat yang hilang sendiri.
- `sonner`: Pesan singkat dengan pustaka Sonner.
- `progress`: Kemajuan atau pemakaian terhadap batas.
- `spinner`: Tanda bahwa sesuatu sedang berjalan.
- `skeleton`: Pengganti sementara saat konten dimuat.
- `tooltip`: Keterangan singkat saat kursor diarahkan.

**Lapisan**

- `dialog`: Tugas singkat di atas halaman.
- `alert-dialog`: Konfirmasi sebelum tindakan yang tidak bisa dibatalkan.
- `sheet`: Panel yang masuk dari tepi layar.
- `drawer`: Panel yang bisa ditarik, terutama untuk ponsel.
- `popover`: Konten tambahan yang menempel pada pemicunya.
- `hover-card`: Pratinjau sebuah tautan saat kursor diarahkan.

**Navigasi**

- `sidebar`: Menu utama aplikasi yang bisa diciutkan.
- `navigation-menu`: Menu situs dengan panel berisi tautan.
- `menubar`: Deretan menu seperti di aplikasi desktop.
- `tabs`: Berpindah tampilan dalam konteks yang sama.
- `breadcrumb`: Posisi halaman di dalam hierarki.
- `pagination`: Berpindah halaman dalam daftar yang panjang.

**Tata letak**

- `accordion`: Bagian yang bisa dibuka dan ditutup.
- `collapsible`: Satu bagian yang bisa dibuka dan ditutup.
- `separator`: Garis pemisah antar bagian.
- `scroll-area`: Area gulir dengan scrollbar yang seragam.
- `resizable`: Panel yang lebarnya bisa diubah.
- `aspect-ratio`: Menjaga perbandingan lebar dan tinggi.
- `direction`: Arah baca untuk bahasa seperti Arab dan Ibrani.

**Percakapan**

- `message`: Satu pesan beserta pengirimnya.
- `bubble`: Balon teks di dalam percakapan.
- `message-scroller`: Area gulir yang mengikuti pesan terbaru.
- `attachment`: Berkas yang dilampirkan, beserta status unggahannya.
- `marker`: Catatan kecil di antara pesan.
- `trace`: Langkah yang dikerjakan sebuah agen.
- `questionnaire`: Pertanyaan yang dijawab satu per satu.

<!-- komponen:selesai -->

## Mengubah tampilan yang sudah ada

1. Kerjakan satu halaman sampai selesai, lalu lanjut ke berikutnya.
2. Ganti elemen dan komponen buatan sendiri dengan padanannya dari daftar di atas. Perilaku, data, teks dan alamat halaman tidak berubah.
3. Ganti warna tetap dengan kelas dari tabel warna, dan hapus `dark:` yang tidak perlu lagi.
4. Hapus CSS dan pustaka tampilan lama setelah tidak ada yang memakainya. Tanyakan dulu sebelum menghapus pustaka.
5. Ada yang tidak punya padanan? Susun dari komponen yang ada, dan katakan itu di laporan Anda.

## Proyek baru

Folder masih kosong? Buat proyeknya dulu, lalu `add`:

| Framework | Perintah |
| --- | --- |
| React | `npm create vite@latest . -- --template react-ts --no-interactive` |
| Vue | `npm create vite@latest . -- --template vue-ts --no-interactive` |
| Svelte | `npx -y sv create . --template minimal --types ts --no-add-ons --no-install` |
| Laravel | `laravel new nama-proyek --react`, atau `--vue`, `--svelte` |

Setelah itu `npm install`, lalu `add` seperti di atas. Pakai React kalau orangnya tidak menyebut framework.

## Sebelum selesai

- Pemeriksaan tipe dan build proyek lolos. Di Laravel juga `npm run check:fix` dan `php artisan test`.
- Tidak ada warna tetap, `asChild` di React, atau elemen buatan sendiri yang punya padanan.
- Bisa dipakai dengan papan ketik, terbaca di mode gelap, dan muat di layar selebar 360 px.

File ini diganti setiap kali `oceancn ai` dijalankan. Aturan khusus proyek tulis di `AGENTS.md` atau `CLAUDE.md`.
