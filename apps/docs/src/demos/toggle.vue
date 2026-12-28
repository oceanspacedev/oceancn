<script setup lang="ts">
import { PhPushPin, PhTextB, PhTextItalic } from "@phosphor-icons/vue"
import { Toggle } from "@oceanui/vue/toggle"
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <Toggle aria-label="Tebal" :default-value="true">
      <PhTextB />
    </Toggle>
    <Toggle aria-label="Miring">
      <PhTextItalic />
    </Toggle>
    <Toggle variant="outline">
      <PhPushPin />
      Sematkan
    </Toggle>
    <Toggle disabled>Nonaktif</Toggle>
  </div>
</template>
