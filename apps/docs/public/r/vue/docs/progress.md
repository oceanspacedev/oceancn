# Progress (Vue)

Kemajuan atau pemakaian terhadap batas.

Pasang: `npx -y oceancn@latest add progress`

```ts
import { Progress } from "@/components/ui/progress"
```

## Contoh

```vue
<script setup lang="ts">
import { Progress } from "@/components/ui/progress"
</script>

<template>
  <div class="w-full max-w-sm">
    <Progress :model-value="64" aria-label="Ruang simpan terpakai" />
  </div>
</template>
```

### Beberapa kemajuan

```vue
<script setup lang="ts">
import { Progress } from "@/components/ui/progress"
</script>

<template>
  <div class="grid w-full max-w-sm gap-4">
    <Progress :model-value="25" aria-label="Foto terunggah" />
    <Progress :model-value="100" aria-label="Dokumen terunggah" />
  </div>
</template>
```

## Referensi

Properti lain diteruskan ke Reka UI: https://reka-ui.com/docs/components/progress
