<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { useVModel } from "@vueuse/core"
import { cn } from "../../lib/utils"

const props = defineProps<{
  class?: HTMLAttributes["class"]
  defaultValue?: string | number
  modelValue?: string | number
}>()

const emits = defineEmits<{
  (e: "update:modelValue", payload: string | number): void
}>()

const modelValue = useVModel(props, "modelValue", emits, {
  passive: true,
  defaultValue: props.defaultValue,
})
</script>

<template>
  <textarea
    v-model="modelValue"
    data-slot="textarea"
    :class="cn('flex field-sizing-content min-h-16 w-full outline-none disabled:cursor-not-allowed disabled:opacity-50 bg-control border-border placeholder:text-placeholder rounded-lg border bg-clip-padding px-3 py-2 text-sm transition-colors focus-visible:border-focus/50 focus-visible:ring-[0.5px] focus-visible:ring-focus/50 disabled:bg-control disabled:text-placeholder aria-invalid:border-destructive aria-invalid:ring-destructive/50 md:text-sm', props.class)"
  />
</template>
