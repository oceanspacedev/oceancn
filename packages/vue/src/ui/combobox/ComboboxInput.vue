<script setup lang="ts">
import type { ComboboxInputEmits, ComboboxInputProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/utils"
import { computed } from "vue"
import {
  ComboboxAnchor,
  ComboboxInput,
  ComboboxTrigger,
  injectComboboxRootContext,
  useForwardPropsEmits,
} from "reka-ui"
import { PhCaretDown } from "@phosphor-icons/vue"
import { InputGroup, InputGroupAddon, InputGroupButton } from "../input-group"
import { selectedValues } from "./combobox"
import ComboboxClear from "./ComboboxClear.vue"

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<ComboboxInputProps & {
  class?: HTMLAttributes["class"]
  showTrigger?: boolean
  showClear?: boolean
}>(), {
  showTrigger: true,
})
const emits = defineEmits<ComboboxInputEmits>()

const delegatedProps = reactiveOmit(props, "class", "showTrigger", "showClear")
const forwarded = useForwardPropsEmits(delegatedProps, emits)

const root = injectComboboxRootContext()
const clearable = computed(() => props.showClear && selectedValues(root.modelValue.value).length > 0)
</script>

<template>
  <ComboboxAnchor as-child>
    <InputGroup :class="cn('w-auto', props.class)">
      <ComboboxInput
        v-bind="{ ...$attrs, ...forwarded }"
        data-slot="input-group-control"
        class="w-full min-w-0 flex-1 outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 border-border placeholder:text-placeholder h-9 bg-clip-padding px-3 py-1 text-sm transition-colors file:h-7 file:text-sm file:font-medium focus-visible:border-focus/50 focus-visible:ring-focus/50 disabled:text-placeholder aria-invalid:border-destructive aria-invalid:ring-destructive/50 md:text-sm rounded-none border-0 bg-transparent shadow-none ring-0 focus-visible:ring-0 disabled:bg-transparent aria-invalid:ring-0"
      />
      <InputGroupAddon align="inline-end">
        <ComboboxClear v-if="clearable" />
        <ComboboxTrigger v-else-if="showTrigger" as-child>
          <InputGroupButton size="icon-xs" variant="ghost" aria-label="Show options" class="data-[state=open]:bg-transparent">
            <PhCaretDown class="text-muted-foreground size-4 pointer-events-none" />
          </InputGroupButton>
        </ComboboxTrigger>
      </InputGroupAddon>
      <slot />
    </InputGroup>
  </ComboboxAnchor>
</template>
