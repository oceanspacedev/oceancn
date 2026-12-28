# Textarea (React)

Isian teks beberapa baris.

Pasang: `npx -y oceancn@latest add textarea`

```ts
import { Textarea } from "@/components/ui/textarea"
```

## Contoh

```tsx
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function TextareaDemo() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="catatan">Catatan</Label>
      <Textarea id="catatan" placeholder="Tulis catatan untuk tim" />
    </div>
  )
}
```

### Dengan label

```tsx
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function Contoh() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="catatan">Catatan</Label>
      <Textarea id="catatan" placeholder="Tulis catatan untuk kurir" />
    </div>
  )
}
```

### Tidak valid

```tsx
import { Textarea } from "@/components/ui/textarea"

export default function Contoh() {
  return (
    <Textarea aria-label="Alasan" aria-invalid="true" placeholder="Alasan wajib diisi" className="max-w-sm" />
  )
}
```

## Referensi

- Keadaan awal: `defaultValue`
- Baca dan ubah dari kode: `value, onChange`
