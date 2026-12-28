# Toggle Group (Vue)

Sekelompok tombol yang bisa dinyalakan dan dimatikan.

Pasang: `npx -y oceancn@latest add toggle-group`

```ts
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
```

## Contoh

```vue
<script setup lang="ts">
import { PhTextB, PhTextItalic, PhTextUnderline } from "@phosphor-icons/vue"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
</script>

<template>
  <ToggleGroup variant="outline" type="multiple" :default-value="['tebal']">
    <ToggleGroupItem value="tebal" aria-label="Tebal">
      <PhTextB />
    </ToggleGroupItem>
    <ToggleGroupItem value="miring" aria-label="Miring">
      <PhTextItalic />
    </ToggleGroupItem>
    <ToggleGroupItem value="garis-bawah" aria-label="Garis bawah">
      <PhTextUnderline />
    </ToggleGroupItem>
  </ToggleGroup>
</template>
```

### Pilih satu

Tanpa `multiple`, hanya satu yang bisa menyala.

```vue
<script setup lang="ts">
import { PhTextAlignCenter, PhTextAlignLeft, PhTextAlignRight } from "@phosphor-icons/vue"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
</script>

<template>
  <ToggleGroup variant="outline" default-value="kiri">
    <ToggleGroupItem value="kiri" aria-label="Rata kiri">
      <PhTextAlignLeft />
    </ToggleGroupItem>
    <ToggleGroupItem value="tengah" aria-label="Rata tengah">
      <PhTextAlignCenter />
    </ToggleGroupItem>
    <ToggleGroupItem value="kanan" aria-label="Rata kanan">
      <PhTextAlignRight />
    </ToggleGroupItem>
  </ToggleGroup>
</template>
```

## Referensi

- Keadaan awal: `default-value`
- Baca dan ubah dari kode: `v-model`

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| ToggleGroup | `spacing` | `number` | `2` | Jarak antar tombol |

Properti lain diteruskan ke Reka UI: https://reka-ui.com/docs/components/toggle-group
