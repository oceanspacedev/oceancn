# Hover Card (Vue)

Pratinjau sebuah tautan saat kursor diarahkan.

Pasang: `npx -y oceancn@latest add hover-card`

```ts
import { HoverCard, HoverCardTrigger, HoverCardContent } from "@/components/ui/hover-card"
```

## Contoh

```vue
<script setup lang="ts">
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
</script>

<template>
  <HoverCard :open-delay="100">
    <HoverCardTrigger as-child>
      <Button variant="link">Rina Ayu</Button>
    </HoverCardTrigger>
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
</template>
```

## Referensi

- Keadaan awal: `default-open`
- Baca dan ubah dari kode: `v-model:open`

Properti lain diteruskan ke Reka UI: https://reka-ui.com/docs/components/hover-card
