# Drawer (React)

Panel yang bisa ditarik, terutama untuk ponsel.

Pasang: `npx -y oceancn@latest add drawer`

```ts
import {
  Drawer,
  DrawerOverlay,
  DrawerTrigger,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
} from "@/components/ui/drawer"
```

## Contoh

```tsx
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { Label } from "@/components/ui/label"

export default function DrawerDemo() {
  return (
    <Drawer showSwipeHandle>
      <DrawerTrigger render={<Button variant="secondary" />}>Buka filter</DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-full max-w-sm">
          <DrawerHeader>
            <DrawerTitle>Filter transaksi</DrawerTitle>
            <DrawerDescription>Tampilkan hanya transaksi yang Anda butuhkan.</DrawerDescription>
          </DrawerHeader>
          <div className="grid gap-3 p-4">
            <Label>
              <Checkbox defaultChecked />
              Pemasukan
            </Label>
            <Label>
              <Checkbox defaultChecked />
              Pengeluaran
            </Label>
            <Label>
              <Checkbox />
              Transfer antar rekening
            </Label>
          </div>
          <DrawerFooter>
            <DrawerClose render={<Button variant="default" />}>Terapkan</DrawerClose>
            <DrawerClose render={<Button variant="ghost" />}>Batal</DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
```

## Referensi

- Keadaan awal: `defaultOpen`
- Baca dan ubah dari kode: `open, onOpenChange`
