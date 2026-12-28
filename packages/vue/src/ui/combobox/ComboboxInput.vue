<script setup lang="ts">
import type { ComboboxInputEmits, ComboboxInputProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/utils"
import { ComboboxInput, ComboboxTrigger, useForwardPropsEmits } from "reka-ui"
import { PhCaretDown } from "@phosphor-icons/vue"
import { InputGroup, InputGroupAddon, InputGroupButton } from "../input-group"

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<ComboboxInputProps & {
  class?: HTMLAttributes["class"]
  showTrigger?: boolean
}>(), {
  showTrigger: true,
})

const emits = defineEmits<ComboboxInputEmits>()

const delegatedProps = reactiveOmit(props, "class", "showTrigger")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <InputGroup class="w-auto">
    <ComboboxInput
      data-slot="input-group-control"
      :class="cn('w-full min-w-0 flex-1 outline-hidden disabled:cursor-not-allowed disabled:opacity-50 border-border placeholder:text-placeholder h-9 bg-clip-padding px-3 py-1 text-sm transition-colors file:h-7 file:text-sm file:font-medium focus-visible:border-focus/50 focus-visible:ring-focus/50 disabled:text-placeholder aria-invalid:border-destructive aria-invalid:ring-destructive/50 md:text-sm rounded-none border-0 bg-transparent shadow-none ring-0 focus-visible:ring-0 disabled:bg-transparent aria-invalid:ring-0', props.class)"
      v-bind="{ ...$attrs, ...forwarded }"
    />
    <InputGroupAddon v-if="showTrigger" align="inline-end">
      <ComboboxTrigger as-child>
        <InputGroupButton size="icon-xs" aria-label="Show options" class="data-[state=open]:bg-transparent">
          <PhCaretDown class="text-muted-foreground size-4 pointer-events-none" />
        </InputGroupButton>
      </ComboboxTrigger>
    </InputGroupAddon>
  </InputGroup>
</template>
