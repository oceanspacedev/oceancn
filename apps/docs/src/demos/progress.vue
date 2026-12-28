<script setup lang="ts">
import { Progress } from "@oceancn/vue/progress"
</script>

<template>
  <div class="w-full max-w-sm">
    <Progress :model-value="64" aria-label="Ruang simpan terpakai" />
  </div>
</template>
