<script setup lang="ts">
import { PhMagnifyingGlass } from "@phosphor-icons/vue"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@oceancn/vue/input-group"
</script>

<template>
  <div class="grid w-full max-w-sm gap-3">
    <InputGroup>
      <InputGroupAddon>
        <PhMagnifyingGlass />
      </InputGroupAddon>
      <InputGroupInput aria-label="Cari proyek" placeholder="Cari proyek" />
    </InputGroup>
    <InputGroup>
      <InputGroupInput aria-label="Subdomain" placeholder="nama-tim" />
      <InputGroupAddon align="inline-end">
        <InputGroupText>.contoh.com</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  </div>
</template>
