<script setup lang="ts">
import { Separator } from "@oceancn/vue/separator"
</script>

<template>
  <div class="w-full max-w-sm text-sm">
    <p class="font-medium">oceancn/ui</p>
    <p class="text-muted-foreground">Satu gaya untuk tiga framework.</p>
    <Separator class="my-4" />
    <div class="flex h-5 items-center gap-4">
      <span>Panduan</span>
      <Separator orientation="vertical" />
      <span>Komponen</span>
      <Separator orientation="vertical" />
      <span>Kode sumber</span>
    </div>
  </div>
</template>
