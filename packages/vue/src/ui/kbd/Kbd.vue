<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/utils"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <kbd
    data-slot="kbd"
    :class="cn('pointer-events-none inline-flex items-center justify-center select-none bg-control border-border text-muted-foreground h-5 w-fit min-w-5 gap-1 rounded-sm border px-1 font-sans text-xs font-medium [&_svg:not([class*=size-])]:size-3', props.class)"
  >
    <slot />
  </kbd>
</template>
