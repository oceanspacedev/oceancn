<script setup lang="ts">
import { Button } from "@oceanui/vue/button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@oceanui/vue/popover"
</script>

<template>
  <Popover>
    <PopoverTrigger as-child><Button variant="secondary">Tentang angka ini</Button></PopoverTrigger>
    <PopoverContent align="end" class="w-64">
      <PopoverHeader>
        <PopoverTitle>Pendapatan bersih</PopoverTitle>
        <PopoverDescription>Sudah dikurangi pengembalian dana dan biaya bank.</PopoverDescription>
      </PopoverHeader>
    </PopoverContent>
  </Popover>
</template>
