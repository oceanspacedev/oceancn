<script setup lang="ts">
import { Button } from "@oceanui/vue/button"
import { Spinner } from "@oceanui/vue/spinner"
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <Button disabled>
      <Spinner data-icon="inline-start" />
      Menyimpan
    </Button>
    <Button variant="secondary" disabled>Nonaktif</Button>
  </div>
</template>
