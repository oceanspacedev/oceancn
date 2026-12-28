<script setup lang="ts">
import { Input } from "@oceanui/vue/input"
</script>

<template>
  <div class="grid w-full max-w-sm gap-3">
    <Input aria-label="Nama proyek" placeholder="Nama proyek" />
    <Input aria-label="Domain" default-value="contoh.com" />
    <Input aria-label="Domain tidak valid" aria-invalid="true" default-value="contoh" />
    <Input aria-label="Nonaktif" disabled placeholder="Nonaktif" />
  </div>
</template>
