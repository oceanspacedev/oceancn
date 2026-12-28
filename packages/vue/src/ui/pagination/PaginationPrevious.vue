<script setup lang="ts">
import type { PaginationPrevProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import type { ButtonVariants } from "../button"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/utils"
import { PaginationPrev, useForwardProps } from "reka-ui"
import { PhCaretLeft } from "@phosphor-icons/vue"
import { buttonVariants } from "../button"

const props = withDefaults(defineProps<PaginationPrevProps & {
  size?: ButtonVariants["size"]
  class?: HTMLAttributes["class"]
}>(), {
  size: "default",
})

const delegatedProps = reactiveOmit(props, "class", "size")
const forwarded = useForwardProps(delegatedProps)
</script>

<template>
  <PaginationPrev
    data-slot="pagination-previous"
    :class="cn(buttonVariants({ variant: 'ghost', size }), 'pl-1.5!', props.class)"
    v-bind="forwarded"
  >
    <slot>
      <PhCaretLeft data-icon="inline-start" class="rtl:rotate-180" />
      <span class="hidden sm:block">Previous</span>
    </slot>
  </PaginationPrev>
</template>
