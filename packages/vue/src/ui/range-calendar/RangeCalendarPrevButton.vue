<script lang="ts" setup>
import type { RangeCalendarPrevProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/utils"
import { RangeCalendarPrev, useForwardProps } from "reka-ui"
import { PhCaretLeft } from "@phosphor-icons/vue"
import { buttonVariants } from "../button"

const props = defineProps<RangeCalendarPrevProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <RangeCalendarPrev
    data-slot="range-calendar-prev-button"
    :class="cn(
      buttonVariants({ variant: 'ghost' }),
      'absolute left-1',
      'size-7 p-0',
      props.class,
    )"
    v-bind="forwardedProps"
  >
    <slot>
      <PhCaretLeft class="size-4" />
    </slot>
  </RangeCalendarPrev>
</template>
