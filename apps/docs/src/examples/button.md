## Varian

Pakai satu tombol utama per bagian. Sisanya sekunder, garis tepi atau polos.

```html
<div class="flex flex-wrap items-center gap-2">
  <Button>Simpan</Button>
  <Button variant="secondary">Batal</Button>
  <Button variant="outline">Pratinjau</Button>
  <Button variant="ghost">Lewati</Button>
  <Button variant="destructive">Hapus</Button>
  <Button variant="link">Pelajari</Button>
</div>
```

## Ukuran

```html
<div class="flex flex-wrap items-center gap-2">
  <Button size="xs">Sangat kecil</Button>
  <Button size="sm">Kecil</Button>
  <Button>Standar</Button>
  <Button size="lg">Besar</Button>
</div>
```

## Dengan ikon

Beri tahu di sisi mana ikonnya dengan `data-icon`, supaya jarak tepinya pas.

```html
<div class="flex flex-wrap items-center gap-2">
  <Button>
    <PlusIcon data-icon="inline-start" />
    Proyek baru
  </Button>
  <Button variant="secondary">
    Lanjut
    <ArrowRightIcon data-icon="inline-end" />
  </Button>
</div>
```

## Hanya ikon

Selalu tulis `aria-label`, karena pembaca layar tidak melihat ikonnya.

```html
<div class="flex flex-wrap items-center gap-2">
  <Button variant="secondary" size="icon" aria-label="Pengaturan">
    <GearIcon />
  </Button>
  <Button variant="ghost" size="icon-sm" aria-label="Opsi lain">
    <DotsThreeIcon />
  </Button>
</div>
```

## Sedang memuat

```html
<div class="flex flex-wrap items-center gap-2">
  <Button disabled>
    <Spinner data-icon="inline-start" />
    Menyimpan
  </Button>
  <Button variant="secondary" disabled>Nonaktif</Button>
</div>
```
