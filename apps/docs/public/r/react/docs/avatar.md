# Avatar (React)

Foto atau inisial seseorang.

Pasang: `npx -y oceancn@latest add avatar`

```ts
import {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarBadge,
} from "@/components/ui/avatar"
```

## Contoh

```tsx
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function AvatarDemo() {
  return (
    <div className="flex items-center gap-3">
      <Avatar>
        <AvatarFallback>RA</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>BS</AvatarFallback>
      </Avatar>
    </div>
  )
}
```

### Ukuran

```tsx
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function Contoh() {
  return (
    <div className="flex items-center gap-3">
      <Avatar size="sm">
        <AvatarFallback>RA</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>RA</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>RA</AvatarFallback>
      </Avatar>
    </div>
  )
}
```

### Bertumpuk

```tsx
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@/components/ui/avatar"

export default function Contoh() {
  return (
    <AvatarGroup>
      <Avatar>
        <AvatarFallback>RA</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>BS</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>DW</AvatarFallback>
      </Avatar>
      <AvatarGroupCount>+5</AvatarGroupCount>
    </AvatarGroup>
  )
}
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| Avatar | `size` | `"default" \| "sm" \| "lg"` | `default` | Ukuran |

Properti lain diteruskan ke Base UI: https://base-ui.com/react/components/avatar
