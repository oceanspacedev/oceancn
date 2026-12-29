# oceancn/ui

65 komponen shadcn bergaya [Kumo](https://kumo-ui.com) untuk React, Vue dan Svelte. Nama, impor dan tampilannya sama di ketiga framework, dan kodenya masuk ke proyek Anda.

## Dengan AI

Tempel ini sekali di Claude Code, Cursor, Codex, atau AI lain yang bisa menjalankan perintah, lalu minta seperti biasa:

```text
Pakai oceancn/ui untuk semua tampilan di proyek ini. Jalankan `npx -y oceancn@latest ai` lalu ikuti panduannya.
```

## Sendiri

Jalankan di folder proyek Anda:

```bash
npx oceancn@latest add button
```

```bash
pnpm dlx oceancn@latest add button
```

```bash
yarn dlx oceancn@latest add button   # Yarn 1: pakai npx
```

```bash
bunx oceancn@latest add button
```

| Perintah | Fungsi |
| --- | --- |
| `add button card dialog` | Memasang beberapa komponen sekaligus |
| `add --all` | Memasang semua komponen |
| `add button --overwrite` | Mengganti komponen dengan versi terbaru |
| `docs select dialog` | Menampilkan contoh dan API untuk framework proyek Anda |
| `list` | Menampilkan semua nama komponen |
| `ai` | Memasang atau memperbarui panduan untuk AI |

Framework-nya dikenali sendiri. Yang belum ada ikut disiapkan: Tailwind CSS, alias `@/`, shadcn dan tema.

## Laravel

Untuk starter kit React, Vue dan Svelte, tambahkan `--overwrite` pada pemasangan pertama. Semua komponen bawaannya diganti, dan halamannya ikut disesuaikan:

```bash
npx oceancn@latest add button --overwrite
```

Cara pakai dan contohnya ada di [github.com/oceanspacedev/oceancn](https://github.com/oceanspacedev/oceancn).
