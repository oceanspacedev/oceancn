<script setup lang="ts">
import { IconPlaceholder } from "@/registry/bases/reka/components/icon-placeholder"

defineProps<{ type?: string }>()
</script>

<template>
  <span
    v-if="type && ['success', 'info', 'warning', 'error', 'loading'].includes(type)"
    data-slot="toast-icon"
    class="shrink-0 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4"
  >
    <IconPlaceholder v-if="type === 'success'" lucide="CircleCheckIcon" tabler="IconCircleCheck" hugeicons="CheckmarkCircle02Icon" phosphor="CheckCircleIcon" remixicon="RiCheckboxCircleLine" aria-hidden="true" />
    <IconPlaceholder v-else-if="type === 'info'" lucide="InfoIcon" tabler="IconInfoCircle" hugeicons="InformationCircleIcon" phosphor="InfoIcon" remixicon="RiInformationLine" aria-hidden="true" />
    <IconPlaceholder v-else-if="type === 'warning'" lucide="TriangleAlertIcon" tabler="IconAlertTriangle" hugeicons="Alert02Icon" phosphor="WarningIcon" remixicon="RiErrorWarningLine" aria-hidden="true" />
    <IconPlaceholder v-else-if="type === 'error'" lucide="OctagonXIcon" tabler="IconAlertOctagon" hugeicons="MultiplicationSignCircleIcon" phosphor="XCircleIcon" remixicon="RiCloseCircleLine" class="text-destructive" aria-hidden="true" />
    <IconPlaceholder v-else lucide="Loader2Icon" tabler="IconLoader" hugeicons="Loading03Icon" phosphor="SpinnerIcon" remixicon="RiLoaderLine" class="animate-spin" aria-hidden="true" />
  </span>
</template>
