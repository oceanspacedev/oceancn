<script setup lang="ts">
import type { ComboboxItemEmits, ComboboxItemProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/utils"
import { ComboboxItem, ComboboxItemIndicator, useForwardPropsEmits } from "reka-ui"
import { PhCheck } from "@phosphor-icons/vue"

const props = defineProps<ComboboxItemProps & { class?: HTMLAttributes["class"] }>()
const emits = defineEmits<ComboboxItemEmits>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <ComboboxItem
    data-slot="combobox-item"
    v-bind="forwarded"
    :class="cn('relative flex w-full items-center outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cursor-pointer gap-2 rounded-md py-1.5 pr-8 pl-2 text-sm data-highlighted:bg-accent data-highlighted:text-accent-foreground [&_svg:not([class*=size-])]:size-4 supports-[anchor-scope:all]:data-highlighted:glide-to', props.class)"
  >
    <slot />
    <ComboboxItemIndicator class="pointer-events-none absolute right-2 flex size-4 items-center justify-center">
      <PhCheck class="pointer-events-none" />
    </ComboboxItemIndicator>
  </ComboboxItem>
</template>
