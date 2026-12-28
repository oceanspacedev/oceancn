# Spinner (Vue)

Tanda bahwa sesuatu sedang berjalan.

Pasang: `npx -y oceancn@latest add spinner`

```ts
import { Spinner } from "@/components/ui/spinner"
```

## Contoh

```vue
<script setup lang="ts">
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
</script>

<template>
  <div class="flex flex-wrap items-center gap-6">
    <Spinner aria-label="Memuat" />
    <Spinner aria-label="Memuat" class="size-6" />
    <Button disabled>
      <Spinner aria-label="Memuat" data-icon="inline-start" />
      Menyimpan
    </Button>
  </div>
</template>
```

### Ukuran

Atur dengan kelas `size-*`.

```vue
<script setup lang="ts">
import { Spinner } from "@/components/ui/spinner"
</script>

<template>
  <div class="flex items-center gap-4">
    <Spinner class="size-3" />
    <Spinner />
    <Spinner class="size-6" />
  </div>
</template>
```

### Di dalam tombol

```vue
<script setup lang="ts">
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
</script>

<template>
  <Button variant="secondary" disabled>
    <Spinner data-icon="inline-start" />
    Mengunggah
  </Button>
</template>
```
