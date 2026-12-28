<script setup lang="ts">
import type { ComboboxInputEmits, ComboboxInputProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { computed } from "vue"
import {
  ComboboxAnchor,
  ComboboxInput,
  ComboboxTrigger,
  injectComboboxRootContext,
  useForwardPropsEmits,
} from "reka-ui"
import { IconPlaceholder } from "@/registry/bases/reka/components/icon-placeholder"
import { InputGroup, InputGroupAddon, InputGroupButton } from "@/registry/bases/reka/ui/input-group"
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
    <InputGroup :class="cn('cn-combobox-input w-auto', props.class)">
      <ComboboxInput
        v-bind="{ ...$attrs, ...forwarded }"
        data-slot="input-group-control"
        class="cn-input cn-input-group-input w-full min-w-0 flex-1 outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
      />
      <InputGroupAddon align="inline-end">
        <ComboboxClear v-if="clearable" />
        <ComboboxTrigger v-else-if="showTrigger" as-child>
          <InputGroupButton size="icon-xs" variant="ghost" aria-label="Show options" class="data-[state=open]:bg-transparent">
            <IconPlaceholder lucide="ChevronDownIcon" tabler="IconChevronDown" hugeicons="ArrowDown01Icon" phosphor="CaretDownIcon" remixicon="RiArrowDownSLine" class="cn-combobox-trigger-icon pointer-events-none" />
          </InputGroupButton>
        </ComboboxTrigger>
      </InputGroupAddon>
      <slot />
    </InputGroup>
  </ComboboxAnchor>
</template>
