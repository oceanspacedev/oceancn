<script setup lang="ts">
import type { MenubarTriggerProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/utils"
import { MenubarTrigger, useForwardProps } from "reka-ui"

const props = defineProps<MenubarTriggerProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <MenubarTrigger
    data-slot="menubar-trigger"
    v-bind="forwardedProps"
    :class="
      cn(
        'flex items-center outline-hidden select-none hover:bg-accent aria-expanded:bg-card h-full rounded-md px-2.5 py-0 text-sm font-medium aria-expanded:shadow-xs',
        props.class,
      )
    "
  >
    <slot />
  </MenubarTrigger>
</template>
