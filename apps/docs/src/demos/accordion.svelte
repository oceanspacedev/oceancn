<script lang="ts">
  import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@oceanui/svelte/accordion"
</script>

<Accordion type="single" value="biaya" class="w-full max-w-md">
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
