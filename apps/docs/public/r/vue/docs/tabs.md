# Tabs (Vue)

Berpindah tampilan dalam konteks yang sama.

Pasang: `npx -y oceancn@latest add tabs`

```ts
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
```

## Contoh

```vue
<script setup lang="ts">
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
</script>

<template>
  <div class="grid w-full max-w-md gap-8">
    <Tabs default-value="ringkasan">
      <TabsList>
        <TabsTrigger value="ringkasan">Ringkasan</TabsTrigger>
        <TabsTrigger value="aktivitas">Aktivitas</TabsTrigger>
        <TabsTrigger value="anggota">Anggota</TabsTrigger>
      </TabsList>
      <TabsContent value="ringkasan">12 proyek aktif bulan ini.</TabsContent>
      <TabsContent value="aktivitas">Belum ada aktivitas hari ini.</TabsContent>
      <TabsContent value="anggota">8 anggota, 2 undangan tertunda.</TabsContent>
    </Tabs>
    <Tabs default-value="umum">
      <TabsList variant="line">
        <TabsTrigger value="umum">Umum</TabsTrigger>
        <TabsTrigger value="tagihan">Tagihan</TabsTrigger>
      </TabsList>
      <TabsContent value="umum">Nama, logo dan zona waktu.</TabsContent>
      <TabsContent value="tagihan">Metode pembayaran dan faktur.</TabsContent>
    </Tabs>
  </div>
</template>
```

### Garis

Untuk berpindah bagian di dalam satu halaman.

```vue
<script setup lang="ts">
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
</script>

<template>
  <Tabs default-value="umum" class="w-full max-w-md">
    <TabsList variant="line">
      <TabsTrigger value="umum">Umum</TabsTrigger>
      <TabsTrigger value="tagihan">Tagihan</TabsTrigger>
      <TabsTrigger value="anggota" disabled>Anggota</TabsTrigger>
    </TabsList>
    <TabsContent value="umum">Nama, logo dan zona waktu.</TabsContent>
    <TabsContent value="tagihan">Metode pembayaran dan faktur.</TabsContent>
  </Tabs>
</template>
```

## Referensi

- Keadaan awal: `default-value`
- Baca dan ubah dari kode: `v-model`

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| TabsList | `variant` | `"default" \| "line"` | `default` | Gaya tampilan |

Properti lain diteruskan ke Reka UI: https://reka-ui.com/docs/components/tabs
