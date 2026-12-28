# Ocean UI

Satu style guide untuk React, Vue dan Svelte. Komponennya dari shadcn, gayanya mengikuti [Kumo](https://github.com/cloudflare/kumo).

| | React | Vue | Svelte |
| --- | --- | --- | --- |
| Sumber komponen | shadcn/ui | shadcn-vue | shadcn-svelte |
| Perilaku | Base UI | Reka UI | Bits UI |
| Gaya | `packages/styles` | `packages/styles` | `packages/styles` |

## Menjalankan

Perlu Node 22.12+ dan pnpm.

```bash
pnpm install
pnpm dev
```

Style guide terbuka di http://localhost:4321.

## Mengubah tampilan

Hanya folder `packages/styles` yang diedit:

| File | Isi |
| --- | --- |
| `tokens.css` | Warna, radius, font. Mulai dari sini untuk mengganti warna merek (`--primary`). |
| `components.css` | Gaya tiap komponen, ditulis dengan `@apply`. |
| `patches.json` | Perbaikan kecil pada kode shadcn yang tidak bisa dijangkau lewat gaya. |

Selama `pnpm dev` berjalan, perubahan langsung masuk ke ketiga framework. Tanpa itu, jalankan `pnpm build:style`.

`packages/{react,vue,svelte}/src` dan `apps/docs/public/r` adalah hasil build. Jangan diedit, karena akan tertimpa.

### Cara kerjanya

Ketiga versi shadcn memakai nama kelas penanda yang sama, misalnya `cn-button`. `scripts/build.mjs` mengganti penanda itu dengan kelas Tailwind dari `components.css`, lalu menulis hasilnya untuk tiap framework. Penanda yang tidak ada di `components.css` memakai gaya bawaan shadcn (nova).

## Memakai di proyek lain

Komponen dipasang lewat CLI shadcn, jadi kodenya masuk ke proyek tujuan. Alamat registry harus bisa diakses dari sana.

```bash
# React
npx shadcn@latest init -b base
npx shadcn@latest add http://localhost:4321/r/react/theme.json
npx shadcn@latest add http://localhost:4321/r/react/button.json

# Vue
npx shadcn-vue@latest init
npx shadcn-vue@latest add http://localhost:4321/r/vue/theme.json
npx shadcn-vue@latest add http://localhost:4321/r/vue/button.json

# Svelte
npx shadcn-svelte@latest init
npx shadcn-svelte@latest add http://localhost:4321/r/svelte/theme.json
npx shadcn-svelte@latest add http://localhost:4321/r/svelte/button.json
```

### Menerbitkan registry

Situs dan registry adalah file statis di `apps/docs/dist`. Alamat registry ikut tertulis di dalam file, jadi isi saat build:

```bash
OCEANUI_REGISTRY_URL=https://alamat-anda/r pnpm build
```

Atau ubah `registryUrl` di `oceanui.config.json`.

## Pemeriksaan

| Perintah | Yang diperiksa |
| --- | --- |
| `pnpm check` | Hasil build terbaru, tes, kontras warna WCAG AA, dan tipe |
| `pnpm build && pnpm test:parity` | Vue dan Svelte dibandingkan piksel demi piksel dengan React, terang dan gelap. Perlu Google Chrome. |

## Memperbarui shadcn

```bash
pnpm sync --latest
pnpm build && pnpm check && pnpm test:parity
```

Versi shadcn dikunci di `oceanui.config.json`. Build berhenti dengan pesan jelas kalau ada patch yang tidak cocok lagi.

## Menambah contoh

Tulis `apps/docs/src/demos/<nama>.tsx`, `.vue` dan `.svelte`, lalu daftarkan di `apps/docs/src/data/components.ts`.

## Lisensi pihak ketiga

Lihat [NOTICE.md](NOTICE.md).
