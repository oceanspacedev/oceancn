# Popover (React)

Konten tambahan yang menempel pada pemicunya.

Pasang: `npx -y oceancn@latest add popover`

```ts
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
```

## Contoh

```tsx
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"

export default function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="secondary" />}>Bagikan</PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Bagikan laporan</PopoverTitle>
          <PopoverDescription>Siapa pun yang punya tautan bisa melihatnya.</PopoverDescription>
        </PopoverHeader>
        <Input aria-label="Tautan" readOnly defaultValue="contoh.com/r/8f2k" />
      </PopoverContent>
    </Popover>
  )
}
```

### Rata akhir

```tsx
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"

export default function Contoh() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="secondary" />}>Tentang angka ini</PopoverTrigger>
      <PopoverContent align="end" className="w-64">
        <PopoverHeader>
          <PopoverTitle>Pendapatan bersih</PopoverTitle>
          <PopoverDescription>Sudah dikurangi pengembalian dana dan biaya bank.</PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
  )
}
```

## Referensi

- Keadaan awal: `defaultOpen`
- Baca dan ubah dari kode: `open, onOpenChange`

Properti lain diteruskan ke Base UI: https://base-ui.com/react/components/popover
