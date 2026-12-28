<script lang="ts" setup>
import type { CalendarPrevProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/utils"
import { CalendarPrev, useForwardProps } from "reka-ui"
import { PhCaretLeft } from "@phosphor-icons/vue"
import { buttonVariants } from "../button"

const props = defineProps<CalendarPrevProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <CalendarPrev
    data-slot="calendar-prev-button"
    :class="cn(
      buttonVariants({ variant: 'ghost' }),
      'pointer-events-auto size-7 p-0',
      props.class,
    )"
    v-bind="forwardedProps"
  >
    <slot>
      <PhCaretLeft class="size-4 rtl:rotate-180" />
    </slot>
  </CalendarPrev>
</template>
