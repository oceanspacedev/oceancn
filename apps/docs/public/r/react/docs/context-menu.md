# Context Menu (React)

Daftar tindakan yang muncul lewat klik kanan.

Pasang: `npx -y oceancn@latest add context-menu`

```ts
import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuGroup,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuRadioGroup,
} from "@/components/ui/context-menu"
```

## Contoh

```tsx
import { useState } from "react"
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"

export default function ContextMenuDemo() {
  const [hidden, setHidden] = useState(false)
  const [sort, setSort] = useState("nama")

  return (
    <ContextMenu>
      <ContextMenuTrigger className="border-border text-muted-foreground flex h-40 w-full max-w-sm items-center justify-center rounded-lg border border-dashed text-sm">
        Klik kanan di sini
      </ContextMenuTrigger>
      <ContextMenuContent className="w-64">
        <ContextMenuGroup>
          <ContextMenuItem>
            Folder baru
            <ContextMenuShortcut>⇧⌘N</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem disabled>Tempel</ContextMenuItem>
          <ContextMenuSub>
            <ContextMenuSubTrigger>Bagikan</ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <ContextMenuItem>Salin tautan</ContextMenuItem>
              <ContextMenuItem>Kirim lewat email</ContextMenuItem>
            </ContextMenuSubContent>
          </ContextMenuSub>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuGroup>
          <ContextMenuCheckboxItem
            checked={hidden}
            onCheckedChange={setHidden}
          >
            Tampilkan berkas tersembunyi
          </ContextMenuCheckboxItem>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuRadioGroup value={sort} onValueChange={setSort}>
          <ContextMenuLabel>Urutkan</ContextMenuLabel>
          <ContextMenuRadioItem value="nama">Nama</ContextMenuRadioItem>
          <ContextMenuRadioItem value="tanggal">Tanggal diubah</ContextMenuRadioItem>
        </ContextMenuRadioGroup>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">Hapus</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| ContextMenuLabel | `inset` | `boolean` |  | Beri ruang di kiri, sejajar dengan item yang punya ikon |
| ContextMenuItem | `inset` | `boolean` |  | Beri ruang di kiri, sejajar dengan item yang punya ikon |
| ContextMenuItem | `variant` | `"default" \| "destructive"` | `default` | Gaya tampilan |
| ContextMenuSubTrigger | `inset` | `boolean` |  | Beri ruang di kiri, sejajar dengan item yang punya ikon |
| ContextMenuCheckboxItem | `inset` | `boolean` |  | Beri ruang di kiri, sejajar dengan item yang punya ikon |
| ContextMenuRadioItem | `inset` | `boolean` |  | Beri ruang di kiri, sejajar dengan item yang punya ikon |

Properti lain diteruskan ke Base UI: https://base-ui.com/react/components/context-menu
