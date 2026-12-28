# Aspect Ratio (Vue)

Menjaga perbandingan lebar dan tinggi.

Pasang: `npx -y oceancn@latest add aspect-ratio`

```ts
import { AspectRatio } from "@/components/ui/aspect-ratio"
```

## Contoh

```vue
<script setup lang="ts">
import { AspectRatio } from "@/components/ui/aspect-ratio"
</script>

<template>
  <div class="border-border w-full max-w-md overflow-hidden rounded-lg border">
    <AspectRatio :ratio="16 / 9">
      <img src="/ombak.svg" alt="Ilustrasi ombak di laut" class="size-full object-cover" />
    </AspectRatio>
  </div>
</template>
```

### Persegi

```vue
<script setup lang="ts">
import { AspectRatio } from "@/components/ui/aspect-ratio"
</script>

<template>
  <div class="w-40">
    <AspectRatio :ratio="1" class="bg-recessed flex items-center justify-center rounded-lg text-sm">1 : 1</AspectRatio>
  </div>
</template>
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| AspectRatio | `ratio` | `number` |  | Lebar dibagi tinggi |
