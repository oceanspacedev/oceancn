# Switch (React)

Menyalakan pengaturan yang langsung berlaku.

Pasang: `npx -y oceancn@latest add switch`

```ts
import { Switch } from "@/components/ui/switch"
```

## Contoh

```tsx
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export default function SwitchDemo() {
  return (
    <div className="grid gap-3">
      <Label>
        <Switch defaultChecked />
        Mode pemeliharaan
      </Label>
      <Label>
        <Switch />
        Cadangan otomatis
      </Label>
      <Label>
        <Switch size="sm" defaultChecked />
        Ukuran kecil
      </Label>
    </div>
  )
}
```

### Ukuran

```tsx
import { Switch } from "@/components/ui/switch"

export default function Contoh() {
  return (
    <div className="flex items-center gap-4">
      <Switch size="sm" defaultChecked aria-label="Kecil" />
      <Switch defaultChecked aria-label="Standar" />
    </div>
  )
}
```

### Nonaktif

```tsx
import { Switch } from "@/components/ui/switch"

export default function Contoh() {
  return (
    <div className="flex items-center gap-4">
      <Switch disabled aria-label="Mati dan dikunci" />
      <Switch disabled defaultChecked aria-label="Menyala dan dikunci" />
    </div>
  )
}
```

## Referensi

- Keadaan awal: `defaultChecked`
- Baca dan ubah dari kode: `checked, onCheckedChange`

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| Switch | `size` | `"sm" \| "default"` | `default` | Ukuran |

Properti lain diteruskan ke Base UI: https://base-ui.com/react/components/switch
