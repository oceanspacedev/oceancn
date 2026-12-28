# Input (React)

Isian teks satu baris.

Pasang: `npx -y oceancn@latest add input`

```ts
import { Input } from "@/components/ui/input"
```

## Contoh

```tsx
import { Input } from "@/components/ui/input"

export default function InputDemo() {
  return (
    <Input aria-label="Nama proyek" placeholder="Nama proyek" className="max-w-sm" />
  )
}
```

### Dengan label

```tsx
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function Contoh() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="proyek">Nama proyek</Label>
      <Input id="proyek" placeholder="Situs perusahaan" />
    </div>
  )
}
```

### Tidak valid

`aria-invalid` memberi tepi merah dan memberi tahu pembaca layar.

```tsx
import { Input } from "@/components/ui/input"

export default function Contoh() {
  return (
    <Input aria-label="Domain" aria-invalid="true" defaultValue="contoh" className="max-w-sm" />
  )
}
```

### Nonaktif

```tsx
import { Input } from "@/components/ui/input"

export default function Contoh() {
  return (
    <Input aria-label="Kode pelanggan" disabled defaultValue="PLG-0042" className="max-w-sm" />
  )
}
```

### Berkas

```tsx
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function Contoh() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="logo">Logo</Label>
      <Input id="logo" type="file" />
    </div>
  )
}
```

## Referensi

- Keadaan awal: `defaultValue`
- Baca dan ubah dari kode: `value, onChange`
