<script setup lang="ts">
import { PhCheckCircle } from "@phosphor-icons/vue"
import { Badge } from "@oceanui/vue/badge"
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <Badge variant="secondary">
      <PhCheckCircle data-icon="inline-start" />
      Terverifikasi
    </Badge>
  </div>
</template>
