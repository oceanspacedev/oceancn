# Dropdown Menu (React)

Daftar tindakan yang muncul dari sebuah tombol.

Pasang: `npx -y oceancn@latest add dropdown-menu`

```ts
import {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from "@/components/ui/dropdown-menu"
```

## Contoh

```tsx
import { CopyIcon, PencilSimpleIcon, TrashIcon } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function DropdownMenuDemo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="secondary" />}>Tindakan</DropdownMenuTrigger>
      <DropdownMenuContent className="w-52" align="start">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Proyek</DropdownMenuLabel>
          <DropdownMenuItem>
            <PencilSimpleIcon />
            Ganti nama
            <DropdownMenuShortcut>⌘R</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <CopyIcon />
            Duplikat
            <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <TrashIcon />
          Hapus
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
```

### Tombol opsi

Pola umum di ujung baris tabel atau kartu.

```tsx
import { DotsThreeIcon } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function Contoh() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label="Opsi" render={<Button variant="ghost" size="icon" />}>
        <DotsThreeIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuItem>Buka</DropdownMenuItem>
        <DropdownMenuItem>Bagikan</DropdownMenuItem>
        <DropdownMenuItem disabled>Pindahkan</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">Hapus</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
```

## Referensi

- Keadaan awal: `defaultOpen`
- Baca dan ubah dari kode: `open, onOpenChange`

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| DropdownMenuLabel | `inset` | `boolean` |  | Beri ruang di kiri, sejajar dengan item yang punya ikon |
| DropdownMenuItem | `inset` | `boolean` |  | Beri ruang di kiri, sejajar dengan item yang punya ikon |
| DropdownMenuItem | `variant` | `"default" \| "destructive"` | `default` | Gaya tampilan |
| DropdownMenuSubTrigger | `inset` | `boolean` |  | Beri ruang di kiri, sejajar dengan item yang punya ikon |
| DropdownMenuCheckboxItem | `inset` | `boolean` |  | Beri ruang di kiri, sejajar dengan item yang punya ikon |
| DropdownMenuRadioItem | `inset` | `boolean` |  | Beri ruang di kiri, sejajar dengan item yang punya ikon |

Properti lain diteruskan ke Base UI: https://base-ui.com/react/components/menu
