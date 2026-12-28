# Scroll Area (Vue)

Area gulir dengan scrollbar yang seragam.

Pasang: `npx -y oceancn@latest add scroll-area`

```ts
import { ScrollArea } from "@/components/ui/scroll-area"
```

## Contoh

```vue
<script setup lang="ts">
import { ScrollArea } from "@/components/ui/scroll-area"

const versions = Array.from({ length: 30 }, (_, i) => `v2.${30 - i}.0`)
</script>

<template>
  <ScrollArea class="border-border h-64 w-56 rounded-lg border">
    <div class="p-4">
      <h4 class="mb-2 text-sm font-medium">Riwayat versi</h4>
      <div
        v-for="version in versions"
        :key="version"
        class="border-hairline border-t py-2 text-sm tabular-nums"
      >
        {{ version }}
      </div>
    </div>
  </ScrollArea>
</template>
```

## Referensi

Properti lain diteruskan ke Reka UI: https://reka-ui.com/docs/components/scroll-area
