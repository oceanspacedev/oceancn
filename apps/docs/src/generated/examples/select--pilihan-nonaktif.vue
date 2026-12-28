<script setup lang="ts">
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@oceancn/vue/select"
</script>

<template>
  <Select>
    <SelectTrigger class="w-56" aria-label="Paket">
      <SelectValue placeholder="Pilih paket" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="Gratis">Gratis</SelectItem>
      <SelectItem value="Tim">Tim</SelectItem>
      <SelectItem value="Khusus" disabled>Khusus</SelectItem>
    </SelectContent>
  </Select>
</template>
