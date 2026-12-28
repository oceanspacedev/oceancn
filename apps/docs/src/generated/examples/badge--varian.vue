<script setup lang="ts">
import { Badge } from "@oceancn/vue/badge"
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <Badge>Baru</Badge>
    <Badge variant="secondary">Draf</Badge>
    <Badge variant="outline">Arsip</Badge>
    <Badge variant="destructive">Gagal</Badge>
  </div>
</template>
