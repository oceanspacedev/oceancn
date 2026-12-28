## Dengan petunjuk

```html
<Field class="w-full max-w-sm">
  <FieldLabel for="nama-toko">Nama toko</FieldLabel>
  <Input id="nama-toko" placeholder="Toko Laut" />
  <FieldDescription>Terlihat di faktur pelanggan.</FieldDescription>
</Field>
```

## Dengan kesalahan

Tulis cara memperbaikinya, bukan hanya apa yang salah.

```html
<Field data-invalid="true" class="w-full max-w-sm">
  <FieldLabel for="telepon">Nomor telepon</FieldLabel>
  <Input id="telepon" aria-invalid="true" defaultValue="0812" />
  <FieldError>Tulis 10 sampai 13 angka.</FieldError>
</Field>
```

## Mendatar

Untuk switch dan checkbox: teks di kiri, kontrol di kanan.

```html
<Field orientation="horizontal" class="w-full max-w-sm">
  <FieldContent>
    <FieldLabel for="laporan">Laporan mingguan</FieldLabel>
    <FieldDescription>Dikirim setiap Senin pagi.</FieldDescription>
  </FieldContent>
  <Switch id="laporan" defaultChecked />
</Field>
```
