<script setup lang="ts">
import { Slider } from "@oceanui/vue/slider"
</script>

<template>
  <div class="w-full max-w-sm py-2">
    <Slider :default-value="[60]" aria-label="Volume" />
  </div>
</template>
