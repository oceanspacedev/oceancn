# Alert (Vue)

Pesan penting di dalam halaman.

Pasang: `npx -y oceancn@latest add alert`

```ts
import { Alert, AlertTitle, AlertDescription, AlertAction } from "@/components/ui/alert"
```

## Contoh

```vue
<script setup lang="ts">
import { PhInfo, PhWarningCircle } from "@phosphor-icons/vue"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
</script>

<template>
  <div class="grid w-full max-w-md gap-3">
    <Alert>
      <PhInfo />
      <AlertTitle>Versi baru tersedia</AlertTitle>
      <AlertDescription>Muat ulang halaman untuk memakai versi terbaru.</AlertDescription>
    </Alert>
    <Alert variant="destructive">
      <PhWarningCircle />
      <AlertTitle>Pembayaran gagal</AlertTitle>
      <AlertDescription>Periksa kartu Anda, lalu coba lagi.</AlertDescription>
    </Alert>
  </div>
</template>
```

### Kesalahan

```vue
<script setup lang="ts">
import { PhWarningCircle } from "@phosphor-icons/vue"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
</script>

<template>
  <Alert variant="destructive" class="max-w-md">
    <PhWarningCircle />
    <AlertTitle>Pembayaran gagal</AlertTitle>
    <AlertDescription>Periksa kartu Anda, lalu coba lagi.</AlertDescription>
  </Alert>
</template>
```

### Singkat

Judul saja sudah cukup kalau pesannya satu kalimat.

```vue
<script setup lang="ts">
import { PhCheckCircle } from "@phosphor-icons/vue"
import { Alert, AlertTitle } from "@/components/ui/alert"
</script>

<template>
  <Alert class="max-w-md">
    <PhCheckCircle />
    <AlertTitle>Perubahan sudah disimpan.</AlertTitle>
  </Alert>
</template>
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| Alert | `variant` | `"default" \| "destructive"` | `default` | Gaya tampilan |
