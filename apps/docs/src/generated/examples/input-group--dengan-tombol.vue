<script setup lang="ts">
import { PhCopy } from "@phosphor-icons/vue"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@oceancn/vue/input-group"
</script>

<template>
  <InputGroup class="max-w-sm">
    <InputGroupInput aria-label="Tautan undangan" readonly default-value="contoh.com/u/8f2k" />
    <InputGroupAddon align="inline-end">
      <InputGroupButton size="icon-xs" aria-label="Salin tautan">
        <PhCopy />
      </InputGroupButton>
    </InputGroupAddon>
  </InputGroup>
</template>
