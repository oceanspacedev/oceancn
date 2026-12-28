<script setup lang="ts">
import { AspectRatio } from "@oceanui/vue/aspect-ratio"
</script>

<template>
  <div class="border-border w-full max-w-md overflow-hidden rounded-lg border">
    <AspectRatio :ratio="16 / 9">
      <img src="/ombak.svg" alt="Ilustrasi ombak di laut" class="size-full object-cover" />
    </AspectRatio>
  </div>
</template>
