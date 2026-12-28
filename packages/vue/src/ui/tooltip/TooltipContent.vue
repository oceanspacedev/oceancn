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
      :class="cn('z-50 w-fit max-w-xs origin-(--reka-tooltip-content-transform-origin) animate-in fade-in-0 zoom-in-96 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-98 bg-popover text-popover-foreground ring-border inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[13px] shadow-md ring-1 data-[side=bottom]:slide-in-from-top-0.5 data-[side=left]:slide-in-from-right-0.5 data-[side=right]:slide-in-from-left-0.5 data-[side=top]:slide-in-from-bottom-0.5 transition-none duration-150 ease-(--ease-smooth) data-closed:duration-100 has-data-[slot=kbd]:pr-1.5', props.class)"
    >
      <slot />

      <TooltipArrow class="bg-foreground fill-foreground z-50 translate-y-[calc(-50%_-_2px)] hidden!" />
    </TooltipContent>
  </TooltipPortal>
</template>
