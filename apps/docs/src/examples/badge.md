## Varian

```html
<div class="flex flex-wrap items-center gap-2">
  <Badge>Baru</Badge>
  <Badge variant="secondary">Draf</Badge>
  <Badge variant="outline">Arsip</Badge>
  <Badge variant="destructive">Gagal</Badge>
</div>
```

## Warna status

Warna `-tint` dan `-text` selalu terbaca, juga di mode gelap.

```html
<div class="flex flex-wrap items-center gap-2">
  <Badge class="bg-success-tint text-success-text">Lunas</Badge>
  <Badge class="bg-warning-tint text-warning-text">Tertunda</Badge>
  <Badge class="bg-destructive-tint text-destructive-text">Telat</Badge>
  <Badge class="bg-info-tint text-info-text">Diproses</Badge>
</div>
```

## Dengan ikon

```html
<div class="flex flex-wrap items-center gap-2">
  <Badge variant="secondary">
    <CheckCircleIcon data-icon="inline-start" />
    Terverifikasi
  </Badge>
</div>
```
