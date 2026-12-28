<script setup lang="ts">
import type { CollapsibleTriggerProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/utils"
import { PhCaretRight } from "@phosphor-icons/vue"
import { CollapsibleTrigger } from "../collapsible"
import TraceIcon from "./TraceIcon.vue"

const props = defineProps<CollapsibleTriggerProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <CollapsibleTrigger
    data-slot="trace-collapsible-trigger"
    v-bind="delegatedProps"
    :class="cn(
      'group/trace-collapsible-trigger flex w-fit max-w-full min-w-0 items-center text-left text-muted-foreground transition-colors outline-none hover:text-foreground has-[[data-status=error]]:text-destructive cursor-pointer gap-1 rounded-md focus-visible:ring-2 focus-visible:ring-ring',
      props.class,
    )"
  >
    <slot />
    <TraceIcon class="transition-transform group-aria-expanded/trace-collapsible-trigger:rotate-90">
      <PhCaretRight />
    </TraceIcon>
  </CollapsibleTrigger>
</template>
