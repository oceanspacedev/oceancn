<script setup lang="ts">
import { PhMinus, PhPlus } from "@phosphor-icons/vue"
import { Button } from "@oceancn/vue/button"
import { ButtonGroup } from "@oceancn/vue/button-group"
</script>

<template>
  <ButtonGroup orientation="vertical" aria-label="Perbesaran">
    <Button variant="secondary" size="icon" aria-label="Perbesar">
      <PhPlus />
    </Button>
    <Button variant="secondary" size="icon" aria-label="Perkecil">
      <PhMinus />
    </Button>
  </ButtonGroup>
</template>
