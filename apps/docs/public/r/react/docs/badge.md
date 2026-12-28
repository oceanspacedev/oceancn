# Badge (React)

Label pendek untuk status atau kategori.

Pasang: `npx -y oceancn@latest add badge`

```ts
import { Badge } from "@/components/ui/badge"
```

## Contoh

```tsx
import { Badge } from "@/components/ui/badge"

export default function BadgeDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>Baru</Badge>
      <Badge variant="secondary">Draf</Badge>
      <Badge className="bg-success-tint text-success-text">Lunas</Badge>
    </div>
  )
}
```

### Varian

```tsx
import { Badge } from "@/components/ui/badge"

export default function Contoh() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>Baru</Badge>
      <Badge variant="secondary">Draf</Badge>
      <Badge variant="outline">Arsip</Badge>
      <Badge variant="destructive">Gagal</Badge>
    </div>
  )
}
```

### Warna status

Warna `-tint` dan `-text` selalu terbaca, juga di mode gelap.

```tsx
import { Badge } from "@/components/ui/badge"

export default function Contoh() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge className="bg-success-tint text-success-text">Lunas</Badge>
      <Badge className="bg-warning-tint text-warning-text">Tertunda</Badge>
      <Badge className="bg-destructive-tint text-destructive-text">Telat</Badge>
      <Badge className="bg-info-tint text-info-text">Diproses</Badge>
    </div>
  )
}
```

### Dengan ikon

```tsx
import { CheckCircleIcon } from "@phosphor-icons/react"
import { Badge } from "@/components/ui/badge"

export default function Contoh() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="secondary">
        <CheckCircleIcon data-icon="inline-start" />
        Terverifikasi
      </Badge>
    </div>
  )
}
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| Badge | `variant` | `"default" \| "secondary" \| "destructive" \| "outline" \| "ghost" \| "link"` | `default` | Gaya tampilan |
