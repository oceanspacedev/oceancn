<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/utils"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-slot="code-block-title"
    :class="cn('min-w-0 truncate [&_svg]:pointer-events-none [&_svg]:inline-block [&_svg]:align-middle text-foreground group-data-[variant=destructive]/code-block:text-destructive-text font-sans text-sm font-medium group-data-[size=sm]/code-block:text-xs *:[svg]:float-start *:[svg]:me-1.5 *:[svg]:h-lh *:[svg]:w-3.5', props.class)"
  >
    <slot />
  </div>
</template>
