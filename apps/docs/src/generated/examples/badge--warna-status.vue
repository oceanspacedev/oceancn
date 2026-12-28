<script setup lang="ts">
import { Badge } from "@oceanui/vue/badge"
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <Badge class="bg-success-tint text-success-text">Lunas</Badge>
    <Badge class="bg-warning-tint text-warning-text">Tertunda</Badge>
    <Badge class="bg-destructive-tint text-destructive-text">Telat</Badge>
    <Badge class="bg-info-tint text-info-text">Diproses</Badge>
  </div>
</template>
