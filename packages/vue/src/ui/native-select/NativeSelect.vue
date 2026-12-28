<script setup lang="ts">
import type { AcceptableValue } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit, useVModel } from "@vueuse/core"
import { cn } from "../../lib/utils"
import { onMounted, ref } from "vue"
import { PhCaretUpDown } from "@phosphor-icons/vue"

defineOptions({
  inheritAttrs: false,
})

const props = defineProps<{
  modelValue?: AcceptableValue | AcceptableValue[]
  defaultValue?: AcceptableValue
  class?: HTMLAttributes["class"]
  size?: "sm" | "default"
}>()

const emit = defineEmits<{
  "update:modelValue": [value: AcceptableValue]
}>()

const modelValue = useVModel(props, "modelValue", emit, {
  passive: true,
  defaultValue: props.defaultValue ?? "",
})

const delegatedProps = reactiveOmit(props, "class", "size", "modelValue", "defaultValue")

const select = ref<HTMLSelectElement>()
onMounted(() => {
  if (select.value?.selectedIndex !== -1) return
  const first = [...select.value.options].find(option => !option.disabled)
  if (first) modelValue.value = first.value
})
</script>

<template>
  <div
    :class="cn('group/native-select relative w-fit has-[select:disabled]:opacity-50', props.class)"
    data-slot="native-select-wrapper"
    :data-size="props.size ?? 'default'"
  >
    <select
      v-bind="{ ...$attrs, ...delegatedProps }"
      ref="select"
      v-model="modelValue"
      data-slot="native-select"
      class="outline-none disabled:pointer-events-none disabled:cursor-not-allowed bg-control border-border h-9 w-full min-w-0 cursor-pointer appearance-none rounded-lg border bg-clip-padding py-1 pr-8 pl-3 text-sm transition-colors select-none focus-visible:border-focus/50 focus-visible:ring-[0.5px] focus-visible:ring-focus/50 aria-invalid:border-destructive aria-invalid:ring-destructive/50 data-[size=sm]:h-6.5 data-[size=sm]:rounded-md data-[size=sm]:pl-2 data-[size=sm]:text-xs"
      :data-size="props.size ?? 'default'"
    >
      <slot />
    </select>
    <PhCaretUpDown class="text-muted-foreground top-1/2 right-2.5 size-4 -translate-y-1/2 pointer-events-none absolute select-none" aria-hidden="true" data-slot="native-select-icon" />
  </div>
</template>
