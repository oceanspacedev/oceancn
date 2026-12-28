<script setup lang="ts">
import type { AcceptableValue } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/utils"
import { injectComboboxRootContext } from "reka-ui"
import { PhX } from "@phosphor-icons/vue"
import { Button } from "../button"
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
    :class="cn('has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-50 bg-elevated border-hairline text-foreground dark:bg-fill flex h-6 w-fit items-center justify-center gap-1 rounded-sm border px-1.5 text-[13px] whitespace-nowrap has-data-[slot=combobox-chip-remove]:pr-0.5 animate-in fade-in-0 zoom-in-90 duration-200 ease-(--ease-smooth)', props.class)"
  >
    <slot>{{ value }}</slot>
    <Button
      v-if="showRemove"
      type="button"
      variant="ghost"
      size="icon-xs"
      :aria-label="`Remove ${value}`"
      data-slot="combobox-chip-remove"
      class="text-muted-foreground inline-flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-sm hover:text-foreground [&_svg]:size-3!"
      :disabled="root.disabled.value"
      @click="remove"
    >
      <PhX class="pointer-events-none" />
    </Button>
  </div>
</template>
