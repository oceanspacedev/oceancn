<script setup lang="ts">
import type { TooltipContentEmits, TooltipContentProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/utils"
import { TooltipArrow, TooltipContent, TooltipPortal, useForwardPropsEmits } from "reka-ui"

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<TooltipContentProps & { class?: HTMLAttributes["class"] }>(), {
  sideOffset: 4,
})

const emits = defineEmits<TooltipContentEmits>()

const delegatedProps = reactiveOmit(props, "class")
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <TooltipPortal>
    <TooltipContent
      data-slot="tooltip-content"
      v-bind="{ ...forwarded, ...$attrs }"
      :class="cn('z-50 w-fit max-w-xs origin-(--reka-tooltip-content-transform-origin) data-open:animate-in data-open:fade-in-0 data-open:zoom-in-90 data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0 data-[state=delayed-open]:zoom-in-90 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-90 bg-popover text-popover-foreground ring-border inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[13px] shadow-md ring-1 duration-150 has-data-[slot=kbd]:pr-1.5', props.class)"
    >
      <slot />

      <TooltipArrow class="bg-foreground fill-foreground z-50 translate-y-[calc(-50%_-_2px)] hidden!" />
    </TooltipContent>
  </TooltipPortal>
</template>
