<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/utils"
import { ComboboxAnchor, injectComboboxRootContext } from "reka-ui"

const props = defineProps<{ class?: HTMLAttributes["class"] }>()

const root = injectComboboxRootContext()
</script>

<template>
  <!-- A click anywhere in the box goes to the input, which handles the keyboard. -->
  <ComboboxAnchor
    data-slot="combobox-chips"
    :class="cn('bg-control border-border flex min-h-9 flex-wrap items-center gap-1.5 rounded-lg border bg-clip-padding px-3 py-1 text-sm transition-colors focus-within:border-focus/50 focus-within:ring-[0.5px] focus-within:ring-focus/50 has-aria-invalid:border-destructive has-aria-invalid:ring-destructive/50 has-data-[slot=combobox-chip]:px-1.5', props.class)"
    @click.self="root.inputElement.value?.focus()"
  >
    <slot />
  </ComboboxAnchor>
</template>
