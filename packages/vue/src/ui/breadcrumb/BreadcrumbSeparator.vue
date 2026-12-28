<script lang="ts" setup>
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/utils"
import { PhCaretRight } from "@phosphor-icons/vue"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <li
    data-slot="breadcrumb-separator"
    role="presentation"
    aria-hidden="true"
    :class="cn('text-placeholder [&>svg]:size-3.5', props.class)"
  >
    <slot>
      <PhCaretRight class="rtl:rotate-180" />
    </slot>
  </li>
</template>
