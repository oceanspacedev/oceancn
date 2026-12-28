<script setup lang="ts">
import { Button } from "@oceanui/vue/button"
import { Spinner } from "@oceanui/vue/spinner"
</script>

<template>
  <div class="flex flex-wrap items-center gap-6">
    <Spinner aria-label="Memuat" />
    <Spinner aria-label="Memuat" class="size-6" />
    <Button disabled>
      <Spinner aria-label="Memuat" data-icon="inline-start" />
      Menyimpan
    </Button>
  </div>
</template>
