<script setup lang="ts">
import type { SplitterGroupEmits, SplitterGroupProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/utils"
import { SplitterGroup, useForwardPropsEmits } from "reka-ui"

const props = withDefaults(defineProps<Omit<SplitterGroupProps, "direction"> & {
  orientation?: "horizontal" | "vertical"
  direction?: "horizontal" | "vertical"
  class?: HTMLAttributes["class"]
}>(), {
  orientation: "horizontal",
})
const emits = defineEmits<SplitterGroupEmits>()

const delegatedProps = reactiveOmit(props, "class", "orientation", "direction")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <SplitterGroup
    v-slot="slotProps"
    data-slot="resizable-panel-group"
    v-bind="forwarded"
    :direction="direction ?? orientation"
    :class="cn('flex h-full w-full data-[orientation=vertical]:flex-col', props.class)"
  >
    <slot v-bind="slotProps" />
  </SplitterGroup>
</template>
