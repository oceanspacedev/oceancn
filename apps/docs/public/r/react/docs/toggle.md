# Toggle (React)

Tombol yang bisa dinyalakan dan dimatikan.

Pasang: `npx -y oceancn@latest add toggle`

```ts
import { Toggle } from "@/components/ui/toggle"
```

## Contoh

```tsx
import { PushPinIcon, TextBIcon, TextItalicIcon } from "@phosphor-icons/react"
import { Toggle } from "@/components/ui/toggle"

export default function ToggleDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle aria-label="Tebal" defaultPressed>
        <TextBIcon />
      </Toggle>
      <Toggle aria-label="Miring">
        <TextItalicIcon />
      </Toggle>
      <Toggle variant="outline">
        <PushPinIcon />
        Sematkan
      </Toggle>
      <Toggle disabled>Nonaktif</Toggle>
    </div>
  )
}
```

### Garis tepi

```tsx
import { PushPinIcon, StarIcon } from "@phosphor-icons/react"
import { Toggle } from "@/components/ui/toggle"

export default function Contoh() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle variant="outline" defaultPressed>
        <PushPinIcon />
        Sematkan
      </Toggle>
      <Toggle variant="outline">
        <StarIcon />
        Favorit
      </Toggle>
    </div>
  )
}
```

### Ukuran

```tsx
import { Toggle } from "@/components/ui/toggle"

export default function Contoh() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle size="sm" variant="outline">Kecil</Toggle>
      <Toggle variant="outline">Standar</Toggle>
      <Toggle size="lg" variant="outline">Besar</Toggle>
    </div>
  )
}
```

## Referensi

- Keadaan awal: `defaultPressed`
- Baca dan ubah dari kode: `pressed, onPressedChange`

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| Toggle | `variant` | `"default" \| "outline"` | `default` | Gaya tampilan |
| Toggle | `size` | `"default" \| "sm" \| "lg"` | `default` | Ukuran |

Properti lain diteruskan ke Base UI: https://base-ui.com/react/components/toggle
