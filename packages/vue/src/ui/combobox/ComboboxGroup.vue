<script setup lang="ts">
import type { ComboboxGroupProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/utils"
import { ComboboxGroup } from "reka-ui"

const props = defineProps<ComboboxGroupProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <ComboboxGroup
    data-slot="combobox-group"
    v-bind="delegatedProps"
    :class="cn('not-first:border-hairline not-first:mt-1.5 not-first:border-t not-first:pt-1.5', props.class)"
  >
    <slot />
  </ComboboxGroup>
</template>
