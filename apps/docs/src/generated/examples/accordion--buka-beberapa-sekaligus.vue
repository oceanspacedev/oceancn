<script setup lang="ts">
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@oceancn/vue/accordion"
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
