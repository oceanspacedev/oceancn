## Pilihan awal

Yang disimpan adalah `value`, yang tampil adalah teksnya.

```html
<Select defaultValue="bulanan">
  <SelectTrigger class="w-56" aria-label="Penagihan">
    <SelectValue placeholder="Pilih penagihan" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="bulanan">Setiap bulan</SelectItem>
    <SelectItem value="tahunan">Setiap tahun</SelectItem>
  </SelectContent>
</Select>
```

## Kecil

```html
<Select>
  <SelectTrigger size="sm" class="w-40" aria-label="Jadwal">
    <SelectValue placeholder="Pilih jadwal" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="Harian">Harian</SelectItem>
    <SelectItem value="Mingguan">Mingguan</SelectItem>
    <SelectItem value="Bulanan">Bulanan</SelectItem>
  </SelectContent>
</Select>
```

## Pilihan nonaktif

```html
<Select>
  <SelectTrigger class="w-56" aria-label="Paket">
    <SelectValue placeholder="Pilih paket" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="Gratis">Gratis</SelectItem>
    <SelectItem value="Tim">Tim</SelectItem>
    <SelectItem value="Khusus" disabled>Khusus</SelectItem>
  </SelectContent>
</Select>
```

## Tidak valid

```html
<Select>
  <SelectTrigger aria-invalid="true" class="w-56" aria-label="Jadwal wajib">
    <SelectValue placeholder="Pilih jadwal" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="Harian">Harian</SelectItem>
    <SelectItem value="Mingguan">Mingguan</SelectItem>
    <SelectItem value="Bulanan">Bulanan</SelectItem>
  </SelectContent>
</Select>
```
