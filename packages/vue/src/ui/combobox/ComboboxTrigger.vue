<script setup lang="ts">
import type { ComboboxTriggerProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/utils"
import { ComboboxTrigger, useForwardProps } from "reka-ui"
import { PhCaretDown } from "@phosphor-icons/vue"

const props = defineProps<ComboboxTriggerProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardProps(delegatedProps)
</script>

<template>
  <ComboboxTrigger
    data-slot="combobox-trigger"
    v-bind="forwarded"
    :class="cn('[&_svg:not([class*=size-])]:size-4', props.class)"
    tabindex="0"
  >
    <slot />
    <PhCaretDown v-if="!asChild" class="text-muted-foreground size-4 pointer-events-none" />
  </ComboboxTrigger>
</template>
