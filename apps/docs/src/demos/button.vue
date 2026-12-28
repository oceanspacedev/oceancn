<script setup lang="ts">
import { PhGear, PhPlus } from "@phosphor-icons/vue"
import { Button } from "@oceanui/vue/button"
</script>

<template>
  <div class="grid justify-items-start gap-4">
    <div class="flex flex-wrap items-center gap-2">
      <Button>Simpan</Button>
      <Button variant="secondary">Sekunder</Button>
      <Button variant="outline">Garis tepi</Button>
      <Button variant="ghost">Polos</Button>
      <Button variant="destructive">Hapus</Button>
      <Button variant="link">Tautan</Button>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <Button size="xs" variant="secondary">Sangat kecil</Button>
      <Button size="sm" variant="secondary">Kecil</Button>
      <Button variant="secondary">Standar</Button>
      <Button size="lg" variant="secondary">Besar</Button>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <Button>
        <PhPlus data-icon="inline-start" />
        Proyek baru
      </Button>
      <Button size="icon" variant="secondary" aria-label="Pengaturan">
        <PhGear />
      </Button>
      <Button disabled>Nonaktif</Button>
    </div>
  </div>
</template>
