<script setup lang="ts">
import type { ComboboxViewportProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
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
    :class="cn('cn-combobox-list overflow-y-auto overscroll-contain', props.class)"
  >
    <slot />
  </ComboboxViewport>
</template>
