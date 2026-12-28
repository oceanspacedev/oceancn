# Hover Card (Svelte)

Pratinjau sebuah tautan saat kursor diarahkan.

Pasang: `npx -y oceancn@latest add hover-card`

```ts
import { HoverCard, HoverCardTrigger, HoverCardContent } from "@/components/ui/hover-card"
```

## Contoh

```svelte
<script lang="ts">
  import { Avatar, AvatarFallback } from "@/components/ui/avatar"
  import { buttonVariants } from "@/components/ui/button"
  import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
</script>

<HoverCard openDelay={100}>
  <HoverCardTrigger class={buttonVariants({ variant: "link" })}>Rina Ayu</HoverCardTrigger>
  <HoverCardContent class="flex w-72 gap-3">
    <Avatar>
      <AvatarFallback>RA</AvatarFallback>
    </Avatar>
    <div class="grid gap-1">
      <p class="font-medium">Rina Ayu</p>
      <p class="text-muted-foreground">Desainer produk di tim Pembayaran.</p>
      <p class="text-muted-foreground text-xs">Bergabung Maret 2024</p>
    </div>
  </HoverCardContent>
</HoverCard>
```

## Referensi

- Keadaan awal: `open`
- Baca dan ubah dari kode: `bind:open`

Properti lain diteruskan ke Bits UI: https://bits-ui.com/docs/components/link-preview
