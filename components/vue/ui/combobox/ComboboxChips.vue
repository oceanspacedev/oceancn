<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"
import { ComboboxAnchor, injectComboboxRootContext } from "reka-ui"

const props = defineProps<{ class?: HTMLAttributes["class"] }>()

const root = injectComboboxRootContext()
</script>

<template>
  <!-- A click anywhere in the box goes to the input, which handles the keyboard. -->
  <ComboboxAnchor
    data-slot="combobox-chips"
    :class="cn('cn-combobox-chips', props.class)"
    @click.self="root.inputElement.value?.focus()"
  >
    <slot />
  </ComboboxAnchor>
</template>
