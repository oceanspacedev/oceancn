<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/utils"
import { Primitive } from "reka-ui"

const props = defineProps<PrimitiveProps & {
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <Primitive
    data-slot="sidebar-group-label"
    data-sidebar="group-label"
    :as="as"
    :as-child="asChild"
    :class="cn(
      'flex shrink-0 items-center outline-hidden [&>svg]:shrink-0 text-muted-foreground ring-sidebar-ring h-8 rounded-md px-3 text-[13px] font-medium transition-[margin,opacity] duration-300 ease-(--ease-smooth) group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0 focus-visible:ring-2 [&>svg]:size-4',
      props.class)"
  >
    <slot />
  </Primitive>
</template>
