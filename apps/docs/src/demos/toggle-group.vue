<script setup lang="ts">
import { PhTextB, PhTextItalic, PhTextUnderline } from "@phosphor-icons/vue"
import { ToggleGroup, ToggleGroupItem } from "@oceanui/vue/toggle-group"
</script>

<template>
  <ToggleGroup variant="outline" type="multiple" :default-value="['tebal']">
    <ToggleGroupItem value="tebal" aria-label="Tebal">
      <PhTextB />
    </ToggleGroupItem>
    <ToggleGroupItem value="miring" aria-label="Miring">
      <PhTextItalic />
    </ToggleGroupItem>
    <ToggleGroupItem value="garis-bawah" aria-label="Garis bawah">
      <PhTextUnderline />
    </ToggleGroupItem>
  </ToggleGroup>
</template>
