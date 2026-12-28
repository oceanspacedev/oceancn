<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/utils"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <tr
    data-slot="table-row"
    :class="cn('has-aria-expanded:bg-muted/50 border-hairline border-b transition-colors hover:bg-elevated data-[state=selected]:bg-accent', props.class)"
  >
    <slot />
  </tr>
</template>
