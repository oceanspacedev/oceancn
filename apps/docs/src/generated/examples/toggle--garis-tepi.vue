<script setup lang="ts">
import { PhPushPin, PhStar } from "@phosphor-icons/vue"
import { Toggle } from "@oceanui/vue/toggle"
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <Toggle variant="outline" :default-value="true">
      <PhPushPin />
      Sematkan
    </Toggle>
    <Toggle variant="outline">
      <PhStar />
      Favorit
    </Toggle>
  </div>
</template>
