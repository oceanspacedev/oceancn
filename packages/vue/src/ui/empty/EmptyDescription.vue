<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/utils"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <p
    data-slot="empty-description"
    :class="cn(
      '[&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary text-sm text-muted-foreground text-balance',
      props.class,
    )"
  >
    <slot />
  </p>
</template>
