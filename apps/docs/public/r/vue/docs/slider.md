# Slider (Vue)

Memilih nilai dalam sebuah rentang.

Pasang: `npx -y oceancn@latest add slider`

```ts
import { Slider } from "@/components/ui/slider"
```

## Contoh

```vue
<script setup lang="ts">
import { Slider } from "@/components/ui/slider"
</script>

<template>
  <div class="w-full max-w-sm py-2">
    <Slider :default-value="[60]" aria-label="Volume" />
  </div>
</template>
```

### Rentang

Dua nilai berarti dua pegangan.

```vue
<script setup lang="ts">
import { Slider } from "@/components/ui/slider"
</script>

<template>
  <div class="w-full max-w-sm py-2">
    <Slider :default-value="[20, 80]" aria-label="Rentang harga" />
  </div>
</template>
```

### Berjenjang

```vue
<script setup lang="ts">
import { Slider } from "@/components/ui/slider"
</script>

<template>
  <div class="w-full max-w-sm py-2">
    <Slider :default-value="[50]" :step="25" aria-label="Kualitas" />
  </div>
</template>
```

## Referensi

- Keadaan awal: `default-value`
- Baca dan ubah dari kode: `v-model`

Properti lain diteruskan ke Reka UI: https://reka-ui.com/docs/components/slider
