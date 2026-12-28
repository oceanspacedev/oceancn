<script setup lang="ts">
import type { ComboboxInputEmits, ComboboxInputProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/utils"
import { ComboboxInput, injectComboboxRootContext, useForwardPropsEmits } from "reka-ui"
import { selectedValues } from "./combobox"

const props = defineProps<ComboboxInputProps & { class?: HTMLAttributes["class"] }>()
const emits = defineEmits<ComboboxInputEmits>()

const delegatedProps = reactiveOmit(props, "class")
const forwarded = useForwardPropsEmits(delegatedProps, emits)

const root = injectComboboxRootContext()

/** Backspace in an empty input removes the last chip. */
function removeLast(event: KeyboardEvent) {
  if (event.isComposing || (event.target as HTMLInputElement).value) return
  root.modelValue.value = selectedValues(root.modelValue.value).slice(0, -1)
}
</script>

<template>
  <ComboboxInput
    data-slot="combobox-chip-input"
    v-bind="forwarded"
    :class="cn('min-w-16 flex-1 outline-none placeholder:text-placeholder bg-transparent', props.class)"
    @keydown.backspace="removeLast"
  />
</template>
