# Switch (Vue)

Menyalakan pengaturan yang langsung berlaku.

Pasang: `npx -y oceancn@latest add switch`

```ts
import { Switch } from "@/components/ui/switch"
```

## Contoh

```vue
<script setup lang="ts">
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
</script>

<template>
  <div class="grid gap-3">
    <Label>
      <Switch :default-value="true" />
      Mode pemeliharaan
    </Label>
    <Label>
      <Switch />
      Cadangan otomatis
    </Label>
    <Label>
      <Switch size="sm" :default-value="true" />
      Ukuran kecil
    </Label>
  </div>
</template>
```

### Ukuran

```vue
<script setup lang="ts">
import { Switch } from "@/components/ui/switch"
</script>

<template>
  <div class="flex items-center gap-4">
    <Switch size="sm" :default-value="true" aria-label="Kecil" />
    <Switch :default-value="true" aria-label="Standar" />
  </div>
</template>
```

### Nonaktif

```vue
<script setup lang="ts">
import { Switch } from "@/components/ui/switch"
</script>

<template>
  <div class="flex items-center gap-4">
    <Switch disabled aria-label="Mati dan dikunci" />
    <Switch disabled :default-value="true" aria-label="Menyala dan dikunci" />
  </div>
</template>
```

## Referensi

- Keadaan awal: `default-value`
- Baca dan ubah dari kode: `v-model`

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| Switch | `size` | `"sm" \| "default"` | `default` | Ukuran |

Properti lain diteruskan ke Reka UI: https://reka-ui.com/docs/components/switch
