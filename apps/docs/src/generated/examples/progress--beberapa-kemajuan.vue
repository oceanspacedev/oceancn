<script setup lang="ts">
import { Progress } from "@oceanui/vue/progress"
</script>

<template>
  <div class="grid w-full max-w-sm gap-4">
    <Progress :model-value="25" aria-label="Foto terunggah" />
    <Progress :model-value="100" aria-label="Dokumen terunggah" />
  </div>
</template>
