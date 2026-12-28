<script setup lang="ts">
import { Switch } from "@oceanui/vue/switch"
</script>

<template>
  <div class="flex items-center gap-4">
    <Switch size="sm" :default-value="true" aria-label="Kecil" />
    <Switch :default-value="true" aria-label="Standar" />
  </div>
</template>
