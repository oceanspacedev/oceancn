<script setup lang="ts">
import { Toggle } from "@oceancn/vue/toggle"
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <Toggle size="sm" variant="outline">Kecil</Toggle>
    <Toggle variant="outline">Standar</Toggle>
    <Toggle size="lg" variant="outline">Besar</Toggle>
  </div>
</template>
