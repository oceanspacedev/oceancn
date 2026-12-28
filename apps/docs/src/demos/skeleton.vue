<script setup lang="ts">
import { Skeleton } from "@oceancn/vue/skeleton"
</script>

<template>
  <div class="flex w-full max-w-sm items-center gap-3">
    <Skeleton class="size-10 rounded-full" />
    <div class="grid flex-1 gap-2">
      <Skeleton class="h-3 w-2/3" />
      <Skeleton class="h-3 w-full" />
    </div>
  </div>
</template>
