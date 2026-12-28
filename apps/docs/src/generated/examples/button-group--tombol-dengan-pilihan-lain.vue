<script setup lang="ts">
import { PhCaretDown } from "@phosphor-icons/vue"
import { Button } from "@oceancn/vue/button"
import { ButtonGroup } from "@oceancn/vue/button-group"
</script>

<template>
  <ButtonGroup>
    <Button>Terbitkan</Button>
    <Button size="icon" aria-label="Pilihan lain">
      <PhCaretDown />
    </Button>
  </ButtonGroup>
</template>
