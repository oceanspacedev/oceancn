<script setup lang="ts">
import { PhPlus } from "@phosphor-icons/vue"
import { Button } from "@oceancn/vue/button"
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
