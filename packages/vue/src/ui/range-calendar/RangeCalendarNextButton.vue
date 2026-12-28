<script lang="ts" setup>
import type { RangeCalendarNextProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/utils"
import { RangeCalendarNext, useForwardProps } from "reka-ui"
import { PhCaretRight } from "@phosphor-icons/vue"
import { buttonVariants } from "../button"

const props = defineProps<RangeCalendarNextProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <RangeCalendarNext
    data-slot="range-calendar-next-button"
    :class="cn(
      buttonVariants({ variant: 'ghost' }),
      'absolute right-1',
      'size-7 p-0',
      props.class,
    )"
    v-bind="forwardedProps"
  >
    <slot>
      <PhCaretRight class="size-4" />
    </slot>
  </RangeCalendarNext>
</template>
