<script setup lang="ts">
import { PhCaretDown } from "@phosphor-icons/vue"
import { Button } from "@oceanui/vue/button"
import { ButtonGroup } from "@oceanui/vue/button-group"
</script>

<template>
  <ButtonGroup>
    <Button>Terbitkan</Button>
    <Button size="icon" aria-label="Pilihan lain">
      <PhCaretDown />
    </Button>
  </ButtonGroup>
</template>
