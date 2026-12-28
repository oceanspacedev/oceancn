# Marker (React)

Catatan kecil di antara pesan.

Pasang: `npx -y oceancn@latest add marker`

```ts
import { Marker, MarkerIcon, MarkerContent } from "@/components/ui/marker"
```

## Contoh

```tsx
import { MagnifyingGlassIcon } from "@phosphor-icons/react"
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker"
import { Spinner } from "@/components/ui/spinner"

export default function MarkerDemo() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <Marker>
        <MarkerIcon>
          <MagnifyingGlassIcon />
        </MarkerIcon>
        <MarkerContent>Mencari di 4 dokumen</MarkerContent>
      </Marker>
      <Marker role="status">
        <MarkerIcon>
          <Spinner aria-label="Memuat" />
        </MarkerIcon>
        <MarkerContent className="shimmer">Sedang berpikir</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerContent>Hari ini</MarkerContent>
      </Marker>
    </div>
  )
}
```

### Dengan garis bawah

```tsx
import { Marker, MarkerContent } from "@/components/ui/marker"

export default function Contoh() {
  return (
    <Marker variant="border" className="w-full max-w-sm">
      <MarkerContent>Percakapan dipindah ke tim Tagihan</MarkerContent>
    </Marker>
  )
}
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| Marker | `variant` | `"default" \| "separator" \| "border"` | `default` | Gaya tampilan |
