<script setup lang="ts">
import type { RadioGroupItemProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/utils"
import {
  RadioGroupIndicator,
  RadioGroupItem,
  useForwardProps,
} from "reka-ui"
import { PhCircle } from "@phosphor-icons/vue"

const props = defineProps<RadioGroupItemProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <RadioGroupItem
    data-slot="radio-group-item"
    v-bind="forwardedProps"
    :class="
      cn(
        'group/radio-group-item peer relative aspect-square shrink-0 border outline-none after:absolute after:-inset-x-3 after:-inset-y-2 disabled:cursor-not-allowed disabled:opacity-50 border-fill bg-card flex size-4 cursor-pointer rounded-full transition-colors hover:border-focus/30 focus-visible:ring-2 focus-visible:ring-ring data-checked:border-contrast data-checked:bg-contrast data-checked:text-contrast-foreground aria-invalid:border-destructive dark:not-aria-invalid:not-aria-checked:border-border',
        props.class,
      )
    "
  >
    <RadioGroupIndicator
      data-slot="radio-group-indicator"
      class="absolute inset-0 flex items-center justify-center"
    >
      <slot>
        <PhCircle class="bg-contrast-foreground absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-[scale] duration-200 ease-(--ease-smooth) starting:scale-0" />
      </slot>
    </RadioGroupIndicator>
  </RadioGroupItem>
</template>
