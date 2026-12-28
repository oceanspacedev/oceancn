# Toggle (Vue)

Tombol yang bisa dinyalakan dan dimatikan.

Pasang: `npx -y oceancn@latest add toggle`

```ts
import { Toggle } from "@/components/ui/toggle"
```

## Contoh

```vue
<script setup lang="ts">
import { PhPushPin, PhTextB, PhTextItalic } from "@phosphor-icons/vue"
import { Toggle } from "@/components/ui/toggle"
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <Toggle aria-label="Tebal" :default-value="true">
      <PhTextB />
    </Toggle>
    <Toggle aria-label="Miring">
      <PhTextItalic />
    </Toggle>
    <Toggle variant="outline">
      <PhPushPin />
      Sematkan
    </Toggle>
    <Toggle disabled>Nonaktif</Toggle>
  </div>
</template>
```

### Garis tepi

```vue
<script setup lang="ts">
import { PhPushPin, PhStar } from "@phosphor-icons/vue"
import { Toggle } from "@/components/ui/toggle"
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <Toggle variant="outline" :default-value="true">
      <PhPushPin />
      Sematkan
    </Toggle>
    <Toggle variant="outline">
      <PhStar />
      Favorit
    </Toggle>
  </div>
</template>
```

### Ukuran

```vue
<script setup lang="ts">
import { Toggle } from "@/components/ui/toggle"
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <Toggle size="sm" variant="outline">Kecil</Toggle>
    <Toggle variant="outline">Standar</Toggle>
    <Toggle size="lg" variant="outline">Besar</Toggle>
  </div>
</template>
```

## Referensi

- Keadaan awal: `default-value`
- Baca dan ubah dari kode: `v-model`

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| Toggle | `variant` | `"default" \| "outline"` | `default` | Gaya tampilan |
| Toggle | `size` | `"default" \| "sm" \| "lg"` | `default` | Ukuran |

Properti lain diteruskan ke Reka UI: https://reka-ui.com/docs/components/toggle
