<script setup lang="ts">
import { PhArrowRight, PhPlus } from "@phosphor-icons/vue"
import { Button } from "@oceanui/vue/button"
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
