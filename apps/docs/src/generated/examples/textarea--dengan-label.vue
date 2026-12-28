<script setup lang="ts">
import { Label } from "@oceancn/vue/label"
import { Textarea } from "@oceancn/vue/textarea"
</script>

<template>
  <div class="grid w-full max-w-sm gap-2">
    <Label for="catatan-vue">Catatan</Label>
    <Textarea id="catatan-vue" placeholder="Tulis catatan untuk kurir" />
  </div>
</template>
