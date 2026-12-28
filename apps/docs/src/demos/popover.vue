<script setup lang="ts">
import { Button } from "@oceanui/vue/button"
import { Input } from "@oceanui/vue/input"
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
    <PopoverTrigger as-child><Button variant="secondary">Bagikan</Button></PopoverTrigger>
    <PopoverContent>
      <PopoverHeader>
        <PopoverTitle>Bagikan laporan</PopoverTitle>
        <PopoverDescription>Siapa pun yang punya tautan bisa melihatnya.</PopoverDescription>
      </PopoverHeader>
      <Input aria-label="Tautan" readonly default-value="contoh.com/r/8f2k" />
    </PopoverContent>
  </Popover>
</template>
