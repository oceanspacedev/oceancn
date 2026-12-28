# Toggle Group (React)

Sekelompok tombol yang bisa dinyalakan dan dimatikan.

Pasang: `npx -y oceancn@latest add toggle-group`

```ts
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
```

## Contoh

```tsx
import { TextBIcon, TextItalicIcon, TextUnderlineIcon } from "@phosphor-icons/react"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export default function ToggleGroupDemo() {
  return (
    <ToggleGroup variant="outline" multiple defaultValue={["tebal"]}>
      <ToggleGroupItem value="tebal" aria-label="Tebal">
        <TextBIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="miring" aria-label="Miring">
        <TextItalicIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="garis-bawah" aria-label="Garis bawah">
        <TextUnderlineIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
```

### Pilih satu

Tanpa `multiple`, hanya satu yang bisa menyala.

```tsx
import { TextAlignCenterIcon, TextAlignLeftIcon, TextAlignRightIcon } from "@phosphor-icons/react"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export default function Contoh() {
  return (
    <ToggleGroup variant="outline" defaultValue={["kiri"]}>
      <ToggleGroupItem value="kiri" aria-label="Rata kiri">
        <TextAlignLeftIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="tengah" aria-label="Rata tengah">
        <TextAlignCenterIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="kanan" aria-label="Rata kanan">
        <TextAlignRightIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
```

## Referensi

- Keadaan awal: `defaultValue`
- Baca dan ubah dari kode: `value, onValueChange`

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| ToggleGroup | `spacing` | `number` | `2` | Jarak antar tombol |

Properti lain diteruskan ke Base UI: https://base-ui.com/react/components/toggle-group
