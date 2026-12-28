<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/utils"
import { NumberFieldInput } from "reka-ui"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <NumberFieldInput
    data-slot="input"
    :class="cn(
      'w-full min-w-0 text-center outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 bg-control border-border placeholder:text-placeholder h-9 rounded-lg border bg-clip-padding px-3 py-1 text-sm transition-colors file:h-7 file:text-sm file:font-medium focus-visible:border-focus/50 focus-visible:ring-[0.5px] focus-visible:ring-focus/50 disabled:bg-control disabled:text-placeholder aria-invalid:border-destructive aria-invalid:ring-destructive/50 md:text-sm',
      props.class,
    )"
  />
</template>
