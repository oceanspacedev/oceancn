<script setup lang="ts">
import { Slider } from "@oceancn/vue/slider"
</script>

<template>
  <div class="w-full max-w-sm py-2">
    <Slider :default-value="[50]" :step="25" aria-label="Kualitas" />
  </div>
</template>
