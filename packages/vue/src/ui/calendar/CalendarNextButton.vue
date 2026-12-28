<script lang="ts" setup>
import type { CalendarNextProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/utils"
import { CalendarNext, useForwardProps } from "reka-ui"
import { PhCaretRight } from "@phosphor-icons/vue"
import { buttonVariants } from "../button"

const props = defineProps<CalendarNextProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <CalendarNext
    data-slot="calendar-next-button"
    :class="cn(
      buttonVariants({ variant: 'ghost' }),
      'pointer-events-auto size-7 p-0',
      props.class,
    )"
    v-bind="forwardedProps"
  >
    <slot>
      <PhCaretRight class="size-4 rtl:rotate-180" />
    </slot>
  </CalendarNext>
</template>
