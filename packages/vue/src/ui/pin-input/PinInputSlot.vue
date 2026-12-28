<script setup lang="ts">
import type { PinInputInputProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/utils"
import { PinInputInput, useForwardProps } from "reka-ui"

const props = defineProps<PinInputInputProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <PinInputInput
    data-slot="pin-input-slot"
    v-bind="forwardedProps"
    :class="cn('relative flex items-center justify-center text-center outline-none focus:z-10 bg-control border-border size-9 border-y border-r text-sm shadow-xs transition-colors first:rounded-l-lg first:border-l last:rounded-r-lg focus:border-focus/50 focus:ring-1 focus:ring-focus/50 aria-invalid:border-destructive', props.class)"
  />
</template>
