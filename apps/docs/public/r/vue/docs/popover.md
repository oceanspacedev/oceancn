# Popover (Vue)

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

```vue
<script setup lang="ts">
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
</script>

<template>
  <Popover>
    <PopoverTrigger as-child><Button variant="secondary">Bagikan</Button></PopoverTrigger>
    <PopoverContent>
      <PopoverHeader>
        <PopoverTitle>Bagikan laporan</PopoverTitle>
        <PopoverDescription>Siapa pun yang punya tautan bisa melihatnya.</PopoverDescription>
      </PopoverHeader>
      <Input aria-label="Tautan" readonly default-value="contoh.com/r/8f2k" />
    </PopoverContent>
  </Popover>
</template>
```

### Rata akhir

```vue
<script setup lang="ts">
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
</script>

<template>
  <Popover>
    <PopoverTrigger as-child><Button variant="secondary">Tentang angka ini</Button></PopoverTrigger>
    <PopoverContent align="end" class="w-64">
      <PopoverHeader>
        <PopoverTitle>Pendapatan bersih</PopoverTitle>
        <PopoverDescription>Sudah dikurangi pengembalian dana dan biaya bank.</PopoverDescription>
      </PopoverHeader>
    </PopoverContent>
  </Popover>
</template>
```

## Referensi

- Keadaan awal: `default-open`
- Baca dan ubah dari kode: `v-model:open`

Properti lain diteruskan ke Reka UI: https://reka-ui.com/docs/components/popover
