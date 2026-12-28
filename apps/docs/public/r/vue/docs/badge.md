# Badge (Vue)

Label pendek untuk status atau kategori.

Pasang: `npx -y oceancn@latest add badge`

```ts
import { Badge } from "@/components/ui/badge"
```

## Contoh

```vue
<script setup lang="ts">
import { Badge } from "@/components/ui/badge"
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <Badge>Baru</Badge>
    <Badge variant="secondary">Draf</Badge>
    <Badge class="bg-success-tint text-success-text">Lunas</Badge>
  </div>
</template>
```

### Varian

```vue
<script setup lang="ts">
import { Badge } from "@/components/ui/badge"
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <Badge>Baru</Badge>
    <Badge variant="secondary">Draf</Badge>
    <Badge variant="outline">Arsip</Badge>
    <Badge variant="destructive">Gagal</Badge>
  </div>
</template>
```

### Warna status

Warna `-tint` dan `-text` selalu terbaca, juga di mode gelap.

```vue
<script setup lang="ts">
import { Badge } from "@/components/ui/badge"
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <Badge class="bg-success-tint text-success-text">Lunas</Badge>
    <Badge class="bg-warning-tint text-warning-text">Tertunda</Badge>
    <Badge class="bg-destructive-tint text-destructive-text">Telat</Badge>
    <Badge class="bg-info-tint text-info-text">Diproses</Badge>
  </div>
</template>
```

### Dengan ikon

```vue
<script setup lang="ts">
import { PhCheckCircle } from "@phosphor-icons/vue"
import { Badge } from "@/components/ui/badge"
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <Badge variant="secondary">
      <PhCheckCircle data-icon="inline-start" />
      Terverifikasi
    </Badge>
  </div>
</template>
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| Badge | `variant` | `"default" \| "secondary" \| "destructive" \| "outline" \| "ghost" \| "link"` | `default` | Gaya tampilan |
