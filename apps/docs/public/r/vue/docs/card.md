# Card (Vue)

Wadah untuk satu topik atau satu objek.

Pasang: `npx -y oceancn@latest add card`

```ts
import {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
} from "@/components/ui/card"
```

## Contoh

```vue
<script setup lang="ts">
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
</script>

<template>
  <Card class="w-full max-w-sm">
    <CardHeader>
      <CardTitle>Paket Tim</CardTitle>
      <CardDescription>Untuk tim hingga 20 orang.</CardDescription>
    </CardHeader>
    <CardContent>
      <p>Rp 450.000 per bulan, termasuk ruang simpan 100 GB.</p>
    </CardContent>
    <CardFooter class="justify-end gap-2">
      <Button variant="ghost">Bandingkan</Button>
      <Button>Pilih paket</Button>
    </CardFooter>
  </Card>
</template>
```

### Kecil

```vue
<script setup lang="ts">
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
</script>

<template>
  <Card size="sm" class="w-full max-w-xs">
    <CardHeader>
      <CardTitle>Pesanan hari ini</CardTitle>
      <CardDescription>Naik 12% dari kemarin.</CardDescription>
    </CardHeader>
    <CardContent>
      <p class="text-2xl font-semibold tabular-nums">128</p>
    </CardContent>
  </Card>
</template>
```

### Dengan tindakan di pojok

```vue
<script setup lang="ts">
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
</script>

<template>
  <Card class="w-full max-w-sm">
    <CardHeader>
      <CardTitle>Anggota tim</CardTitle>
      <CardDescription>8 orang punya akses.</CardDescription>
      <CardAction>
        <Button variant="secondary" size="sm">Undang</Button>
      </CardAction>
    </CardHeader>
    <CardContent>
      <p>Undangan berlaku selama 7 hari.</p>
    </CardContent>
  </Card>
</template>
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| Card | `size` | `"default" \| "sm"` | `default` | Ukuran |
