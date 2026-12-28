<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/utils"
import { injectComboboxRootContext } from "reka-ui"
import { PhX } from "@phosphor-icons/vue"
import { InputGroupButton } from "../input-group"

const props = defineProps<{ class?: HTMLAttributes["class"] }>()

const root = injectComboboxRootContext()

function clear() {
  root.modelValue.value = root.multiple.value ? [] : undefined as any
  root.filterSearch.value = ""
  root.inputElement.value?.focus()
}
</script>

<template>
  <InputGroupButton
    variant="ghost"
    size="icon-xs"
    aria-label="Clear"
    data-slot="combobox-clear"
    :class="cn(props.class)"
    @click="clear"
  >
    <PhX class="pointer-events-none" />
  </InputGroupButton>
</template>
