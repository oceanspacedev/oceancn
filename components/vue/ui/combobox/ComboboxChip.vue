<script setup lang="ts">
import type { AcceptableValue } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { cn } from "cn"
import { injectComboboxRootContext } from "reka-ui"
import { IconPlaceholder } from "@/registry/bases/reka/components/icon-placeholder"
import { Button } from "@/registry/bases/reka/ui/button"
import { selectedValues } from "./combobox"

const props = withDefaults(defineProps<{
  value: AcceptableValue
  showRemove?: boolean
  class?: HTMLAttributes["class"]
}>(), {
  showRemove: true,
})

const root = injectComboboxRootContext()

function remove() {
  root.modelValue.value = selectedValues(root.modelValue.value).filter(value => value !== props.value)
  root.inputElement.value?.focus()
}
</script>

<template>
  <div
    data-slot="combobox-chip"
    :class="cn('cn-combobox-chip has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-50', props.class)"
  >
    <slot>{{ value }}</slot>
    <Button
      v-if="showRemove"
      type="button"
      variant="ghost"
      size="icon-xs"
      :aria-label="`Remove ${value}`"
      data-slot="combobox-chip-remove"
      class="cn-combobox-chip-remove"
      :disabled="root.disabled.value"
      @click="remove"
    >
      <IconPlaceholder lucide="XIcon" tabler="IconX" hugeicons="Cancel01Icon" phosphor="XIcon" remixicon="RiCloseLine" class="cn-combobox-chip-indicator-icon pointer-events-none" />
    </Button>
  </div>
</template>
