<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"
import { injectComboboxRootContext } from "reka-ui"
import { IconPlaceholder } from "@/registry/bases/reka/components/icon-placeholder"
import { InputGroupButton } from "@/registry/bases/reka/ui/input-group"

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
    :class="cn('cn-combobox-clear', props.class)"
    @click="clear"
  >
    <IconPlaceholder lucide="XIcon" tabler="IconX" hugeicons="Cancel01Icon" phosphor="XIcon" remixicon="RiCloseLine" class="cn-combobox-clear-icon pointer-events-none" />
  </InputGroupButton>
</template>
