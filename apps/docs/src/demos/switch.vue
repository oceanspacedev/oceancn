<script setup lang="ts">
import { Label } from "@oceancn/vue/label"
import { Switch } from "@oceancn/vue/switch"
</script>

<template>
  <div class="grid gap-3">
    <Label>
      <Switch :default-value="true" />
      Mode pemeliharaan
    </Label>
    <Label>
      <Switch />
      Cadangan otomatis
    </Label>
    <Label>
      <Switch size="sm" :default-value="true" />
      Ukuran kecil
    </Label>
  </div>
</template>
