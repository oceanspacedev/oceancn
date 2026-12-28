<script setup lang="ts">
import type { SelectTriggerProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/utils"
import { SelectIcon, SelectTrigger, useForwardProps } from "reka-ui"
import { PhCaretUpDown } from "@phosphor-icons/vue"

const props = withDefaults(
  defineProps<SelectTriggerProps & { class?: HTMLAttributes["class"], size?: "sm" | "default" }>(),
  { size: "default" },
)

const delegatedProps = reactiveOmit(props, "class", "size")
const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <SelectTrigger
    data-slot="select-trigger"
    :data-size="size"
    v-bind="forwardedProps"
    :class="cn(
      'flex w-fit items-center justify-between whitespace-nowrap outline-none disabled:cursor-not-allowed disabled:opacity-50 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:items-center [&_svg]:pointer-events-none [&_svg]:shrink-0 bg-control border-border data-placeholder:text-placeholder cursor-pointer gap-1.5 rounded-lg border bg-clip-padding py-0 pr-2.5 pl-3 text-sm font-normal shadow-xs transition-colors select-none focus-visible:border-focus/50 focus-visible:ring-[0.5px] focus-visible:ring-focus/50 aria-invalid:border-destructive aria-invalid:ring-destructive/50 data-[size=default]:h-9 data-[size=sm]:h-6.5 data-[size=sm]:rounded-md data-[size=sm]:px-2 data-[size=sm]:text-xs *:data-[slot=select-value]:flex *:data-[slot=select-value]:gap-1.5 [&_svg:not([class*=size-])]:size-4',
      props.class,
    )"
  >
    <slot />
    <SelectIcon as-child>
      <PhCaretUpDown class="text-muted-foreground size-4 pointer-events-none" />
    </SelectIcon>
  </SelectTrigger>
</template>
