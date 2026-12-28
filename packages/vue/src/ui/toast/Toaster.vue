<script setup lang="ts">
import type { ToastProviderProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/utils"
import { ToastPortal, ToastProvider, ToastViewport, useForwardProps } from "reka-ui"
import { toast } from "./index"
import ToastList from "./ToastList.vue"

const props = withDefaults(defineProps<ToastProviderProps & { class?: HTMLAttributes["class"] }>(), {
  limit: 3,
})

const delegatedProps = reactiveOmit(props, "class", "toastManager")
const forwarded = useForwardProps(delegatedProps)
</script>

<template>
  <ToastProvider v-bind="forwarded" :toast-manager="toastManager ?? toast">
    <slot />
    <ToastList />
    <ToastPortal>
      <ToastViewport
        data-slot="toast-viewport"
        :class="cn('pointer-events-none fixed inset-x-4 bottom-4 z-50 mx-auto w-auto max-w-sm outline-none sm:right-4 sm:left-auto sm:mx-0 sm:w-full', props.class)"
      />
    </ToastPortal>
  </ToastProvider>
</template>
