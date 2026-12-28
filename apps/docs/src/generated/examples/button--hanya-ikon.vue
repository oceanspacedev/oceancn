<script setup lang="ts">
import { PhDotsThree, PhGear } from "@phosphor-icons/vue"
import { Button } from "@oceanui/vue/button"
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <Button variant="secondary" size="icon" aria-label="Pengaturan">
      <PhGear />
    </Button>
    <Button variant="ghost" size="icon-sm" aria-label="Opsi lain">
      <PhDotsThree />
    </Button>
  </div>
</template>
