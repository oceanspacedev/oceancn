<script setup lang="ts">
import type { AccordionTriggerProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/utils"
import {
  AccordionHeader,
  AccordionTrigger,
} from "reka-ui"
import { PhCaretDown } from "@phosphor-icons/vue"

const props = defineProps<AccordionTriggerProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <AccordionHeader class="flex">
    <AccordionTrigger
      data-slot="accordion-trigger"
      v-bind="delegatedProps"
      :class="
        cn(
          'group/accordion-trigger relative flex flex-1 items-start justify-between border border-transparent transition-all outline-none disabled:pointer-events-none disabled:opacity-50 rounded-md py-3 text-left text-sm font-medium cursor-pointer hover:no-underline hover:text-foreground/80 focus-visible:ring-2 focus-visible:ring-ring **:data-[slot=accordion-trigger-icon]:ml-auto **:data-[slot=accordion-trigger-icon]:size-4 **:data-[slot=accordion-trigger-icon]:text-muted-foreground',
          props.class,
        )
      "
    >
      <slot />
      <slot name="icon">
        <PhCaretDown data-slot="accordion-trigger-icon" class="pointer-events-none shrink-0 transition-transform duration-250 ease-(--ease-smooth) group-aria-expanded/accordion-trigger:rotate-180" />
      </slot>
    </AccordionTrigger>
  </AccordionHeader>
</template>
