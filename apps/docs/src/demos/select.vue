<script setup lang="ts">
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@oceanui/vue/select"
</script>

<template>
  <Select>
    <SelectTrigger class="w-full max-w-56" aria-label="Region">
      <SelectValue placeholder="Pilih region" />
    </SelectTrigger>
    <SelectContent>
      <SelectGroup>
        <SelectLabel>Asia Tenggara</SelectLabel>
        <SelectItem value="Jakarta">Jakarta</SelectItem>
        <SelectItem value="Singapura">Singapura</SelectItem>
        <SelectItem value="Kuala Lumpur">Kuala Lumpur</SelectItem>
      </SelectGroup>
    </SelectContent>
  </Select>
</template>
