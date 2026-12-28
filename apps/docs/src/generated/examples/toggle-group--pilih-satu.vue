<script setup lang="ts">
import { PhTextAlignCenter, PhTextAlignLeft, PhTextAlignRight } from "@phosphor-icons/vue"
import { ToggleGroup, ToggleGroupItem } from "@oceancn/vue/toggle-group"
</script>

<template>
  <ToggleGroup variant="outline" default-value="kiri">
    <ToggleGroupItem value="kiri" aria-label="Rata kiri">
      <PhTextAlignLeft />
    </ToggleGroupItem>
    <ToggleGroupItem value="tengah" aria-label="Rata tengah">
      <PhTextAlignCenter />
    </ToggleGroupItem>
    <ToggleGroupItem value="kanan" aria-label="Rata kanan">
      <PhTextAlignRight />
    </ToggleGroupItem>
  </ToggleGroup>
</template>
