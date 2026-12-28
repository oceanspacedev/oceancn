# Marker (Vue)

Catatan kecil di antara pesan.

Pasang: `npx -y oceancn@latest add marker`

```ts
import { Marker, MarkerIcon, MarkerContent } from "@/components/ui/marker"
```

## Contoh

```vue
<script setup lang="ts">
import { PhMagnifyingGlass } from "@phosphor-icons/vue"
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker"
import { Spinner } from "@/components/ui/spinner"
</script>

<template>
  <div class="grid w-full max-w-sm gap-6">
    <Marker>
      <MarkerIcon>
        <PhMagnifyingGlass />
      </MarkerIcon>
      <MarkerContent>Mencari di 4 dokumen</MarkerContent>
    </Marker>
    <Marker role="status">
      <MarkerIcon>
        <Spinner aria-label="Memuat" />
      </MarkerIcon>
      <MarkerContent class="shimmer">Sedang berpikir</MarkerContent>
    </Marker>
    <Marker variant="separator">
      <MarkerContent>Hari ini</MarkerContent>
    </Marker>
  </div>
</template>
```

### Dengan garis bawah

```vue
<script setup lang="ts">
import { Marker, MarkerContent } from "@/components/ui/marker"
</script>

<template>
  <Marker variant="border" class="w-full max-w-sm">
    <MarkerContent>Percakapan dipindah ke tim Tagihan</MarkerContent>
  </Marker>
</template>
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| Marker | `variant` | `"default" \| "separator" \| "border"` | `default` | Gaya tampilan |
