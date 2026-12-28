<script setup lang="ts">
import { Button } from "@oceanui/vue/button"
import { Spinner } from "@oceanui/vue/spinner"
</script>

<template>
  <Button variant="secondary" disabled>
    <Spinner data-icon="inline-start" />
    Mengunggah
  </Button>
</template>
