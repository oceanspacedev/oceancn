<script setup lang="ts">
import { PhMagnifyingGlass } from "@phosphor-icons/vue"
import { Marker, MarkerContent, MarkerIcon } from "@oceanui/vue/marker"
import { Spinner } from "@oceanui/vue/spinner"
</script>

<template>
  <div class="grid w-full max-w-sm gap-6">
    <Marker>
      <MarkerIcon>
        <PhMagnifyingGlass />
      </MarkerIcon>
      <MarkerContent>Mencari di 4 dokumen</MarkerContent>
    </Marker>
    <Marker role="status">
      <MarkerIcon>
        <Spinner aria-label="Memuat" />
      </MarkerIcon>
      <MarkerContent class="shimmer">Sedang berpikir</MarkerContent>
    </Marker>
    <Marker variant="separator">
      <MarkerContent>Hari ini</MarkerContent>
    </Marker>
  </div>
</template>
