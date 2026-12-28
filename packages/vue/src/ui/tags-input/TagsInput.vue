<script setup lang="ts">
import type { TagsInputRootEmits, TagsInputRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/utils"
import { TagsInputRoot, useForwardPropsEmits } from "reka-ui"

const props = defineProps<TagsInputRootProps & { class?: HTMLAttributes["class"] }>()
const emits = defineEmits<TagsInputRootEmits>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <TagsInputRoot
    v-slot="slotProps" v-bind="forwarded" :class="cn(
      'outline-none bg-control border-border flex min-h-9 flex-wrap items-center gap-1.5 rounded-lg border bg-clip-padding px-3 py-1 text-sm transition-colors focus-within:border-focus/50 focus-within:ring-[0.5px] focus-within:ring-focus/50 has-aria-invalid:border-destructive has-aria-invalid:ring-destructive/50 has-data-[slot=combobox-chip]:px-1.5 has-data-reka-collection-item:px-1.5',
      props.class)"
  >
    <slot v-bind="slotProps" />
  </TagsInputRoot>
</template>
