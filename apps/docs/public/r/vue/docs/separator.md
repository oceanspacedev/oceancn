# Separator (Vue)

Garis pemisah antar bagian.

Pasang: `npx -y oceancn@latest add separator`

```ts
import { Separator } from "@/components/ui/separator"
```

## Contoh

```vue
<script setup lang="ts">
import { Separator } from "@/components/ui/separator"
</script>

<template>
  <div class="w-full max-w-sm text-sm">
    <p class="font-medium">oceancn/ui</p>
    <p class="text-muted-foreground">Satu gaya untuk tiga framework.</p>
    <Separator class="my-4" />
    <div class="flex h-5 items-center gap-4">
      <span>Panduan</span>
      <Separator orientation="vertical" />
      <span>Komponen</span>
      <Separator orientation="vertical" />
      <span>Kode sumber</span>
    </div>
  </div>
</template>
```

### Tegak

```vue
<script setup lang="ts">
import { Separator } from "@/components/ui/separator"
</script>

<template>
  <div class="flex h-5 items-center gap-3 text-sm">
    <span>Draf</span>
    <Separator orientation="vertical" />
    <span>Diubah 5 menit lalu</span>
  </div>
</template>
```

## Referensi

Properti lain diteruskan ke Reka UI: https://reka-ui.com/docs/components/separator
