<script setup lang="ts">
import type { TagsInputItemProps } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/utils"
import { TagsInputItem, useForwardProps } from "reka-ui"

const props = defineProps<TagsInputItemProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <TagsInputItem v-bind="forwardedProps" :class="cn('bg-elevated border-hairline text-foreground dark:bg-fill flex h-6 w-fit items-center justify-center gap-1 rounded-sm border px-1.5 text-[13px] whitespace-nowrap has-data-[slot=combobox-chip-remove]:pr-0.5 data-[state=active]:ring-2 data-[state=active]:ring-ring has-[button]:pr-0.5', props.class)">
    <slot />
  </TagsInputItem>
</template>
