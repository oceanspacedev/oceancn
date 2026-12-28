# Empty (Vue)

Keadaan kosong, beserta langkah berikutnya.

Pasang: `npx -y oceancn@latest add empty`

```ts
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
  EmptyMedia,
} from "@/components/ui/empty"
```

## Contoh

```vue
<script setup lang="ts">
import { PhFolderOpen } from "@phosphor-icons/vue"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
</script>

<template>
  <Empty>
    <EmptyHeader>
      <EmptyMedia variant="icon">
        <PhFolderOpen />
      </EmptyMedia>
      <EmptyTitle>Belum ada proyek</EmptyTitle>
      <EmptyDescription>Buat proyek pertama untuk mulai mengundang tim.</EmptyDescription>
    </EmptyHeader>
    <EmptyContent>
      <Button>Buat proyek</Button>
    </EmptyContent>
  </Empty>
</template>
```

### Hasil pencarian kosong

```vue
<script setup lang="ts">
import { PhMagnifyingGlass } from "@phosphor-icons/vue"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
</script>

<template>
  <Empty>
    <EmptyHeader>
      <EmptyMedia variant="icon">
        <PhMagnifyingGlass />
      </EmptyMedia>
      <EmptyTitle>Tidak ada yang cocok</EmptyTitle>
      <EmptyDescription>Coba kata lain, atau hapus filternya.</EmptyDescription>
    </EmptyHeader>
    <EmptyContent>
      <Button variant="secondary">Hapus filter</Button>
    </EmptyContent>
  </Empty>
</template>
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| EmptyMedia | `variant` | `"default" \| "icon"` | `default` | Gaya tampilan |
