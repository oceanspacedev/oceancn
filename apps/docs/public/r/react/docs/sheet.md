# Sheet (React)

Panel yang masuk dari tepi layar.

Pasang: `npx -y oceancn@latest add sheet`

```ts
import {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
```

## Contoh

```tsx
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export default function SheetDemo() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="secondary" />}>Buka filter</SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Filter</SheetTitle>
          <SheetDescription>Persempit daftar proyek.</SheetDescription>
        </SheetHeader>
        <div className="grid gap-3 px-6">
          <Label>
            <Checkbox defaultChecked />
            Aktif
          </Label>
          <Label>
            <Checkbox />
            Diarsipkan
          </Label>
        </div>
        <SheetFooter>
          <Button>Terapkan</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
```

### Dari tepi lain

```tsx
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export default function Contoh() {
  return (
    <div className="flex flex-wrap gap-2">
      <Sheet>
        <SheetTrigger render={<Button variant="secondary" />}>Dari kiri</SheetTrigger>
        <SheetContent side="left">
          <SheetHeader>
            <SheetTitle>Dari kiri</SheetTitle>
            <SheetDescription>Panel ini masuk dari tepi yang Anda pilih.</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
      <Sheet>
        <SheetTrigger render={<Button variant="secondary" />}>Dari bawah</SheetTrigger>
        <SheetContent side="bottom">
          <SheetHeader>
            <SheetTitle>Dari bawah</SheetTitle>
            <SheetDescription>Panel ini masuk dari tepi yang Anda pilih.</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  )
}
```

## Referensi

- Keadaan awal: `defaultOpen`
- Baca dan ubah dari kode: `open, onOpenChange`

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| SheetContent | `side` | `"top" \| "right" \| "bottom" \| "left"` | `right` | Muncul di sisi mana |
| SheetContent | `showCloseButton` | `boolean` | `true` | Tampilkan tombol tutup |

Properti lain diteruskan ke Base UI: https://base-ui.com/react/components/dialog
