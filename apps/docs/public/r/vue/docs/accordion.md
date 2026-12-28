# Accordion (Vue)

Bagian yang bisa dibuka dan ditutup.

Pasang: `npx -y oceancn@latest add accordion`

```ts
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
```

## Contoh

```vue
<script setup lang="ts">
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
</script>

<template>
  <Accordion default-value="biaya" class="w-full max-w-md">
    <AccordionItem value="biaya">
      <AccordionTrigger>Bagaimana cara menghitung biayanya?</AccordionTrigger>
      <AccordionContent>Tagihan dihitung per anggota aktif setiap bulan.</AccordionContent>
    </AccordionItem>
    <AccordionItem value="batal">
      <AccordionTrigger>Bisakah saya berhenti kapan saja?</AccordionTrigger>
      <AccordionContent>Bisa. Akses tetap berlaku sampai akhir periode tagihan.</AccordionContent>
    </AccordionItem>
    <AccordionItem value="data">
      <AccordionTrigger>Di mana data saya disimpan?</AccordionTrigger>
      <AccordionContent>Di region yang Anda pilih saat membuat proyek.</AccordionContent>
    </AccordionItem>
  </Accordion>
</template>
```

### Buka beberapa sekaligus

```vue
<script setup lang="ts">
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
</script>

<template>
  <Accordion type="multiple" class="w-full max-w-md">
    <AccordionItem value="kirim">
      <AccordionTrigger>Berapa lama pengirimannya?</AccordionTrigger>
      <AccordionContent>Dua sampai empat hari kerja.</AccordionContent>
    </AccordionItem>
    <AccordionItem value="retur">
      <AccordionTrigger>Bagaimana kalau barangnya rusak?</AccordionTrigger>
      <AccordionContent>Kirim fotonya, kami ganti tanpa biaya.</AccordionContent>
    </AccordionItem>
  </Accordion>
</template>
```

## Referensi

- Keadaan awal: `default-value`
- Baca dan ubah dari kode: `v-model`

Properti lain diteruskan ke Reka UI: https://reka-ui.com/docs/components/accordion
