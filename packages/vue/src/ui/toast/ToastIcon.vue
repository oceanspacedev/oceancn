<script setup lang="ts">
import { PhCheckCircle, PhInfo, PhSpinner, PhWarning, PhXCircle } from "@phosphor-icons/vue"

defineProps<{ type?: string }>()
</script>

<template>
  <span
    v-if="type && ['success', 'info', 'warning', 'error', 'loading'].includes(type)"
    data-slot="toast-icon"
    class="shrink-0 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4"
  >
    <PhCheckCircle v-if="type === 'success'" aria-hidden="true" />
    <PhInfo v-else-if="type === 'info'" aria-hidden="true" />
    <PhWarning v-else-if="type === 'warning'" aria-hidden="true" />
    <PhXCircle v-else-if="type === 'error'" class="text-destructive" aria-hidden="true" />
    <PhSpinner v-else class="animate-spin" aria-hidden="true" />
  </span>
</template>
