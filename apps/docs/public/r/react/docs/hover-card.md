# Hover Card (React)

Pratinjau sebuah tautan saat kursor diarahkan.

Pasang: `npx -y oceancn@latest add hover-card`

```ts
import { HoverCard, HoverCardTrigger, HoverCardContent } from "@/components/ui/hover-card"
```

## Contoh

```tsx
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"

export default function HoverCardDemo() {
  return (
    <HoverCard>
      <HoverCardTrigger delay={100} render={<Button variant="link" />}>Rina Ayu</HoverCardTrigger>
      <HoverCardContent className="flex w-72 gap-3">
        <Avatar>
          <AvatarFallback>RA</AvatarFallback>
        </Avatar>
        <div className="grid gap-1">
          <p className="font-medium">Rina Ayu</p>
          <p className="text-muted-foreground">Desainer produk di tim Pembayaran.</p>
          <p className="text-muted-foreground text-xs">Bergabung Maret 2024</p>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}
```

## Referensi

- Keadaan awal: `defaultOpen`
- Baca dan ubah dari kode: `open, onOpenChange`

Properti lain diteruskan ke Base UI: https://base-ui.com/react/components/preview-card
