# Typography (React)

Gaya judul, paragraf, kutipan dan daftar. Hanya kelas Tailwind, tanpa komponen.

## Contoh

```tsx
export default function TypographyDemo() {
  return (
    <article className="w-full max-w-xl text-base">
      <h1 className="text-3xl font-semibold tracking-tight text-balance">Panduan pengiriman</h1>
      <p className="text-muted-foreground mt-2 text-lg text-pretty">Cara memilih kurir dan menghitung ongkos kirim.</p>
      <h2 className="mt-8 text-2xl font-semibold tracking-tight">Memilih kurir</h2>
      <p className="mt-3 leading-7">
        Bandingkan harga dan waktu tiba di <a href="#" className="text-link underline underline-offset-3">halaman kurir</a>.
        Pakai kode <code className="bg-recessed rounded-md px-1.5 py-0.5 font-mono text-sm">ONGKIR10</code> untuk potongan 10 persen.
      </p>
      <blockquote className="border-border text-muted-foreground mt-4 border-l-2 pl-4">Paket sebelum pukul 14.00 dikirim di hari yang sama.</blockquote>
      <h3 className="mt-6 text-lg font-semibold">Yang perlu disiapkan</h3>
      <ul className="mt-3 list-disc space-y-1 pl-5 leading-7">
        <li>Alamat lengkap dan kode pos</li>
        <li>Berat paket dalam gram</li>
        <li>Nomor telepon penerima</li>
      </ul>
      <p className="text-muted-foreground mt-6 text-sm">Terakhir diperbarui 5 Januari 2026.</p>
    </article>
  )
}
```
