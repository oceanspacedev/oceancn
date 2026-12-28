<script setup lang="ts">
import { Button } from "@oceancn/vue/button"
import { Spinner } from "@oceancn/vue/spinner"
</script>

<template>
  <Button variant="secondary" disabled>
    <Spinner data-icon="inline-start" />
    Mengunggah
  </Button>
</template>
