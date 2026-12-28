<script setup lang="ts">
import type { AccordionContentProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/utils"
import { AccordionContent } from "reka-ui"

const props = defineProps<AccordionContentProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <AccordionContent
    data-slot="accordion-content"
    v-bind="delegatedProps"
    class="overflow-hidden text-sm duration-250 ease-(--ease-smooth) data-closed:duration-200 data-open:animate-accordion-down data-closed:animate-accordion-up"
  >
    <div
      :class="cn(
        '[&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4 pt-0 pb-4 text-muted-foreground',
        props.class,
      )"
    >
      <slot />
    </div>
  </AccordionContent>
</template>
