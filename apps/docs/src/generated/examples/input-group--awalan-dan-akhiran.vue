<script setup lang="ts">
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@oceancn/vue/input-group"
</script>

<template>
  <InputGroup class="max-w-sm">
    <InputGroupAddon>
      <InputGroupText>Rp</InputGroupText>
    </InputGroupAddon>
    <InputGroupInput aria-label="Harga" placeholder="0" />
    <InputGroupAddon align="inline-end">
      <InputGroupText>per bulan</InputGroupText>
    </InputGroupAddon>
  </InputGroup>
</template>
