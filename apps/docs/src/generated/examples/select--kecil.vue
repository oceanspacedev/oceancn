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
    <SelectTrigger size="sm" class="w-40" aria-label="Jadwal">
      <SelectValue placeholder="Pilih jadwal" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="Harian">Harian</SelectItem>
      <SelectItem value="Mingguan">Mingguan</SelectItem>
      <SelectItem value="Bulanan">Bulanan</SelectItem>
    </SelectContent>
  </Select>
</template>
