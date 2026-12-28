# Item (React)

Satu baris berisi ikon, teks dan tindakan.

Pasang: `npx -y oceancn@latest add item`

```ts
import {
  Item,
  ItemMedia,
  ItemContent,
  ItemActions,
  ItemGroup,
  ItemSeparator,
  ItemTitle,
  ItemDescription,
  ItemHeader,
  ItemFooter,
} from "@/components/ui/item"
```

## Contoh

```tsx
import { DotsThreeIcon, ShieldCheckIcon } from "@phosphor-icons/react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"

const members = [
  { name: "Rina Ayu", initials: "RA", role: "Pemilik" },
  { name: "Bagas Saputra", initials: "BS", role: "Editor" },
]

export default function ItemDemo() {
  return (
    <div className="grid w-full max-w-md gap-4">
      <Item variant="outline">
        <ItemMedia variant="icon">
          <ShieldCheckIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Verifikasi dua langkah</ItemTitle>
          <ItemDescription>Minta kode tambahan setiap kali masuk.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="secondary" size="sm">Aktifkan</Button>
        </ItemActions>
      </Item>
      <ItemGroup className="gap-0">
        {members.map((member) => (
          <Item key={member.name} size="sm" role="listitem">
            <ItemMedia>
              <Avatar>
                <AvatarFallback>{member.initials}</AvatarFallback>
              </Avatar>
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{member.name}</ItemTitle>
              <ItemDescription>{member.role}</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button variant="ghost" size="icon-sm" aria-label={`Opsi untuk ${member.name}`}>
                <DotsThreeIcon />
              </Button>
            </ItemActions>
          </Item>
        ))}
      </ItemGroup>
    </div>
  )
}
```

### Varian

```tsx
import { Item, ItemContent, ItemDescription, ItemTitle } from "@/components/ui/item"

export default function Contoh() {
  return (
    <div className="grid w-full max-w-md gap-3">
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>Garis tepi</ItemTitle>
          <ItemDescription>Untuk baris yang berdiri sendiri.</ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="muted">
        <ItemContent>
          <ItemTitle>Redup</ItemTitle>
          <ItemDescription>Untuk keterangan di sela isi lain.</ItemDescription>
        </ItemContent>
      </Item>
    </div>
  )
}
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| Item | `variant` | `"default" \| "outline" \| "muted"` | `default` | Gaya tampilan |
| Item | `size` | `"default" \| "sm" \| "xs"` | `default` | Ukuran |
| ItemMedia | `variant` | `"default" \| "icon" \| "image"` | `default` | Gaya tampilan |
