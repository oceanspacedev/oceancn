# Textarea (Vue)

Isian teks beberapa baris.

Pasang: `npx -y oceancn@latest add textarea`

```ts
import { Textarea } from "@/components/ui/textarea"
```

## Contoh

```vue
<script setup lang="ts">
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
</script>

<template>
  <div class="grid w-full max-w-sm gap-2">
    <Label for="catatan">Catatan</Label>
    <Textarea id="catatan" placeholder="Tulis catatan untuk tim" />
  </div>
</template>
```

### Dengan label

```vue
<script setup lang="ts">
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
</script>

<template>
  <div class="grid w-full max-w-sm gap-2">
    <Label for="catatan">Catatan</Label>
    <Textarea id="catatan" placeholder="Tulis catatan untuk kurir" />
  </div>
</template>
```

### Tidak valid

```vue
<script setup lang="ts">
import { Textarea } from "@/components/ui/textarea"
</script>

<template>
  <Textarea aria-label="Alasan" aria-invalid="true" placeholder="Alasan wajib diisi" class="max-w-sm" />
</template>
```

## Referensi

- Keadaan awal: `default-value`
- Baca dan ubah dari kode: `v-model`
