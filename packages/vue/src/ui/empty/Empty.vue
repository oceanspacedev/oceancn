<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/utils"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-slot="empty"
    :class="cn(
      'flex w-full min-w-0 flex-1 flex-col items-center justify-center text-center text-balance border-fill bg-control gap-6 rounded-xl border border-solid px-10 py-16',
      props.class,
    )"
  >
    <slot />
  </div>
</template>
