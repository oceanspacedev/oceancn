# Separator (React)

Garis pemisah antar bagian.

Pasang: `npx -y oceancn@latest add separator`

```ts
import { Separator } from "@/components/ui/separator"
```

## Contoh

```tsx
import { Separator } from "@/components/ui/separator"

export default function SeparatorDemo() {
  return (
    <div className="w-full max-w-sm text-sm">
      <p className="font-medium">oceancn/ui</p>
      <p className="text-muted-foreground">Satu gaya untuk tiga framework.</p>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-4">
        <span>Panduan</span>
        <Separator orientation="vertical" />
        <span>Komponen</span>
        <Separator orientation="vertical" />
        <span>Kode sumber</span>
      </div>
    </div>
  )
}
```

### Tegak

```tsx
import { Separator } from "@/components/ui/separator"

export default function Contoh() {
  return (
    <div className="flex h-5 items-center gap-3 text-sm">
      <span>Draf</span>
      <Separator orientation="vertical" />
      <span>Diubah 5 menit lalu</span>
    </div>
  )
}
```

## Referensi

Properti lain diteruskan ke Base UI: https://base-ui.com/react/components/separator
