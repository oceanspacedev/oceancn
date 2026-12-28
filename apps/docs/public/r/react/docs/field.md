# Field (React)

Menyatukan label, input, petunjuk dan pesan kesalahan.

Pasang: `npx -y oceancn@latest add field`

```ts
import {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldContent,
  FieldTitle,
} from "@/components/ui/field"
```

## Contoh

```tsx
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function FieldDemo() {
  return (
    <FieldGroup className="w-full max-w-sm">
      <Field>
        <FieldLabel htmlFor="surel">Email</FieldLabel>
        <Input id="surel" type="email" placeholder="nama@contoh.com" />
        <FieldDescription>Dipakai untuk masuk dan menerima tagihan.</FieldDescription>
      </Field>
      <Field data-invalid="true">
        <FieldLabel htmlFor="sandi">Kata sandi</FieldLabel>
        <Input id="sandi" type="password" aria-invalid="true" defaultValue="12345" />
        <FieldError>Gunakan minimal 12 karakter.</FieldError>
      </Field>
    </FieldGroup>
  )
}
```

### Dengan petunjuk

```tsx
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function Contoh() {
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel htmlFor="nama-toko">Nama toko</FieldLabel>
      <Input id="nama-toko" placeholder="Toko Laut" />
      <FieldDescription>Terlihat di faktur pelanggan.</FieldDescription>
    </Field>
  )
}
```

### Dengan kesalahan

Tulis cara memperbaikinya, bukan hanya apa yang salah.

```tsx
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function Contoh() {
  return (
    <Field data-invalid="true" className="w-full max-w-sm">
      <FieldLabel htmlFor="telepon">Nomor telepon</FieldLabel>
      <Input id="telepon" aria-invalid="true" defaultValue="0812" />
      <FieldError>Tulis 10 sampai 13 angka.</FieldError>
    </Field>
  )
}
```

### Mendatar

Untuk switch dan checkbox: teks di kiri, kontrol di kanan.

```tsx
import { Field, FieldContent, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"

export default function Contoh() {
  return (
    <Field orientation="horizontal" className="w-full max-w-sm">
      <FieldContent>
        <FieldLabel htmlFor="laporan">Laporan mingguan</FieldLabel>
        <FieldDescription>Dikirim setiap Senin pagi.</FieldDescription>
      </FieldContent>
      <Switch id="laporan" defaultChecked />
    </Field>
  )
}
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| FieldLegend | `variant` | `"legend" \| "label"` | `legend` | Gaya tampilan |
| Field | `orientation` | `"vertical" \| "horizontal" \| "responsive"` | `vertical` | Arah susunan |
