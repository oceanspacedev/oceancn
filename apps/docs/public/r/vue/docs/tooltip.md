# Tooltip (Vue)

Keterangan singkat saat kursor diarahkan.

Pasang: `npx -y oceancn@latest add tooltip`

```ts
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/components/ui/tooltip"
```

## Contoh

```vue
<script setup lang="ts">
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
</script>

<template>
  <TooltipProvider>
    <Tooltip>
      <TooltipTrigger as-child><Button variant="secondary">Arahkan kursor</Button></TooltipTrigger>
      <TooltipContent>Terakhir disimpan 2 menit lalu</TooltipContent>
    </Tooltip>
  </TooltipProvider>
</template>
```

### Di tombol ikon

Tooltip melengkapi `aria-label`, bukan menggantikannya.

```vue
<script setup lang="ts">
import { PhDownloadSimple } from "@phosphor-icons/vue"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
</script>

<template>
  <TooltipProvider>
    <Tooltip>
      <TooltipTrigger as-child><Button variant="ghost" size="icon" aria-label="Unduh">
        <PhDownloadSimple />
      </Button></TooltipTrigger>
      <TooltipContent side="right">Unduh laporan</TooltipContent>
    </Tooltip>
  </TooltipProvider>
</template>
```

## Referensi

- Keadaan awal: `default-open`
- Baca dan ubah dari kode: `v-model:open`

Properti lain diteruskan ke Reka UI: https://reka-ui.com/docs/components/tooltip
