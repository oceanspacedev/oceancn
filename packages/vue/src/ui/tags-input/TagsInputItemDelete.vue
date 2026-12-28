<script setup lang="ts">
import type { TagsInputItemDeleteProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/utils"
import { TagsInputItemDelete, useForwardProps } from "reka-ui"
import { PhX } from "@phosphor-icons/vue"

const props = defineProps<TagsInputItemDeleteProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <TagsInputItemDelete v-bind="forwardedProps" :class="cn('text-muted-foreground inline-flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-sm hover:text-foreground [&_svg]:size-3!', props.class)">
    <slot>
      <PhX class="w-4 h-4" />
    </slot>
  </TagsInputItemDelete>
</template>
