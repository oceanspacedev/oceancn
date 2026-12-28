<script setup lang="ts">
import type { ComboboxLabelProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { ComboboxLabel } from "reka-ui"

const props = defineProps<ComboboxLabelProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <ComboboxLabel
    data-slot="combobox-label"
    v-bind="delegatedProps"
    :class="cn('cn-combobox-label', props.class)"
  >
    <slot />
  </ComboboxLabel>
</template>
