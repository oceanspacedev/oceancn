<script setup lang="ts">
import { Switch } from "@oceancn/vue/switch"
</script>

<template>
  <div class="flex items-center gap-4">
    <Switch disabled aria-label="Mati dan dikunci" />
    <Switch disabled :default-value="true" aria-label="Menyala dan dikunci" />
  </div>
</template>
