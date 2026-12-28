# Input (Vue)

Isian teks satu baris.

Pasang: `npx -y oceancn@latest add input`

```ts
import { Input } from "@/components/ui/input"
```

## Contoh

```vue
<script setup lang="ts">
import { Input } from "@/components/ui/input"
</script>

<template>
  <Input aria-label="Nama proyek" placeholder="Nama proyek" class="max-w-sm" />
</template>
```

### Dengan label

```vue
<script setup lang="ts">
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
</script>

<template>
  <div class="grid w-full max-w-sm gap-2">
    <Label for="proyek">Nama proyek</Label>
    <Input id="proyek" placeholder="Situs perusahaan" />
  </div>
</template>
```

### Tidak valid

`aria-invalid` memberi tepi merah dan memberi tahu pembaca layar.

```vue
<script setup lang="ts">
import { Input } from "@/components/ui/input"
</script>

<template>
  <Input aria-label="Domain" aria-invalid="true" default-value="contoh" class="max-w-sm" />
</template>
```

### Nonaktif

```vue
<script setup lang="ts">
import { Input } from "@/components/ui/input"
</script>

<template>
  <Input aria-label="Kode pelanggan" disabled default-value="PLG-0042" class="max-w-sm" />
</template>
```

### Berkas

```vue
<script setup lang="ts">
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
</script>

<template>
  <div class="grid w-full max-w-sm gap-2">
    <Label for="logo">Logo</Label>
    <Input id="logo" type="file" />
  </div>
</template>
```

## Referensi

- Keadaan awal: `default-value`
- Baca dan ubah dari kode: `v-model`
