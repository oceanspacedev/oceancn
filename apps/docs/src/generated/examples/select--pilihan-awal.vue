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
  <Select default-value="bulanan">
    <SelectTrigger class="w-56" aria-label="Penagihan">
      <SelectValue placeholder="Pilih penagihan" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="bulanan">Setiap bulan</SelectItem>
      <SelectItem value="tahunan">Setiap tahun</SelectItem>
    </SelectContent>
  </Select>
</template>
