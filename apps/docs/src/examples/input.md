## Dengan label

```html
<div class="grid w-full max-w-sm gap-2">
  <Label for="proyek">Nama proyek</Label>
  <Input id="proyek" placeholder="Situs perusahaan" />
</div>
```

## Tidak valid

`aria-invalid` memberi tepi merah dan memberi tahu pembaca layar.

```html
<Input aria-label="Domain" aria-invalid="true" defaultValue="contoh" class="max-w-sm" />
```

## Nonaktif

```html
<Input aria-label="Kode pelanggan" disabled defaultValue="PLG-0042" class="max-w-sm" />
```

## Berkas

```html
<div class="grid w-full max-w-sm gap-2">
  <Label for="logo">Logo</Label>
  <Input id="logo" type="file" />
</div>
```
