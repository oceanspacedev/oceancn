<script setup lang="ts">
import { ScrollArea } from "@oceanui/vue/scroll-area"

const versions = Array.from({ length: 30 }, (_, i) => `v2.${30 - i}.0`)
</script>

<template>
  <ScrollArea class="border-border h-64 w-56 rounded-lg border">
    <div class="p-4">
      <h4 class="mb-2 text-sm font-medium">Riwayat versi</h4>
      <div
        v-for="version in versions"
        :key="version"
        class="border-hairline border-t py-2 text-sm tabular-nums"
      >
        {{ version }}
      </div>
    </div>
  </ScrollArea>
</template>
