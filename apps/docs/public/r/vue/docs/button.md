# Button (Vue)

Memicu sebuah tindakan. Pakai satu tombol utama per bagian.

Pasang: `npx -y oceancn@latest add button`

```ts
import { Button } from "@/components/ui/button"
```

## Contoh

```vue
<script setup lang="ts">
import { PhPlus } from "@phosphor-icons/vue"
import { Button } from "@/components/ui/button"
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <Button>Simpan</Button>
    <Button variant="secondary">
      <PhPlus data-icon="inline-start" />
      Proyek baru
    </Button>
  </div>
</template>
```

### Varian

Pakai satu tombol utama per bagian. Sisanya sekunder, garis tepi atau polos.

```vue
<script setup lang="ts">
import { Button } from "@/components/ui/button"
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <Button>Simpan</Button>
    <Button variant="secondary">Batal</Button>
    <Button variant="outline">Pratinjau</Button>
    <Button variant="ghost">Lewati</Button>
    <Button variant="destructive">Hapus</Button>
    <Button variant="link">Pelajari</Button>
  </div>
</template>
```

### Ukuran

```vue
<script setup lang="ts">
import { Button } from "@/components/ui/button"
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <Button size="xs">Sangat kecil</Button>
    <Button size="sm">Kecil</Button>
    <Button>Standar</Button>
    <Button size="lg">Besar</Button>
  </div>
</template>
```

### Dengan ikon

Beri tahu di sisi mana ikonnya dengan `data-icon`, supaya jarak tepinya pas.

```vue
<script setup lang="ts">
import { PhArrowRight, PhPlus } from "@phosphor-icons/vue"
import { Button } from "@/components/ui/button"
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <Button>
      <PhPlus data-icon="inline-start" />
      Proyek baru
    </Button>
    <Button variant="secondary">
      Lanjut
      <PhArrowRight data-icon="inline-end" />
    </Button>
  </div>
</template>
```

### Hanya ikon

Selalu tulis `aria-label`, karena pembaca layar tidak melihat ikonnya.

```vue
<script setup lang="ts">
import { PhDotsThree, PhGear } from "@phosphor-icons/vue"
import { Button } from "@/components/ui/button"
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <Button variant="secondary" size="icon" aria-label="Pengaturan">
      <PhGear />
    </Button>
    <Button variant="ghost" size="icon-sm" aria-label="Opsi lain">
      <PhDotsThree />
    </Button>
  </div>
</template>
```

### Sedang memuat

```vue
<script setup lang="ts">
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <Button disabled>
      <Spinner data-icon="inline-start" />
      Menyimpan
    </Button>
    <Button variant="secondary" disabled>Nonaktif</Button>
  </div>
</template>
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| Button | `variant` | `"default" \| "outline" \| "secondary" \| "ghost" \| "destructive" \| "link"` | `default` | Gaya tampilan |
| Button | `size` | `"default" \| "xs" \| "sm" \| "lg" \| "icon" \| "icon-xs" \| "icon-sm" \| "icon-lg"` | `default` | Ukuran |
