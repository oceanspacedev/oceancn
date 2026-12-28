<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/utils"
import { PhSpinnerGap } from "@phosphor-icons/vue"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <PhSpinnerGap role="status" aria-label="Loading" :class="cn('size-4 animate-spin', props.class)" />
</template>
