<script setup lang="ts">
import type { ComboboxViewportProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/utils"
import { ComboboxViewport, injectComboboxRootContext, useForwardProps } from "reka-ui"

const props = defineProps<ComboboxViewportProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardProps(delegatedProps)
const root = injectComboboxRootContext()
</script>

<template>
  <ComboboxViewport
    data-slot="combobox-list"
    :data-empty="root.filterState.value.count === 0 ? '' : undefined"
    v-bind="forwarded"
    :class="cn('overscroll-contain no-scrollbar max-h-80 scroll-py-1.5 overflow-y-auto p-1.5 data-empty:p-0 supports-[anchor-scope:all]:glide supports-[anchor-scope:all]:has-data-highlighted:glide-on', props.class)"
  >
    <slot />
  </ComboboxViewport>
</template>
