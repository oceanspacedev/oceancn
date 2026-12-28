<script setup lang="ts">
import { Badge } from "@oceanui/vue/badge"
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <Badge>Utama</Badge>
    <Badge variant="secondary">Sekunder</Badge>
    <Badge variant="outline">Garis tepi</Badge>
    <Badge variant="destructive">Gagal</Badge>
    <Badge class="bg-success-tint text-success-text">Aktif</Badge>
    <Badge class="bg-warning-tint text-warning-text">Tertunda</Badge>
    <Badge class="bg-info-tint text-info-text">Info</Badge>
  </div>
</template>
