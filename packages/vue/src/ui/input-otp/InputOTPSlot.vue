<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/utils"
import { useForwardProps } from "reka-ui"
import { computed } from "vue"
import { useVueOTPContext } from "vue-input-otp"

const props = defineProps<{ index: number, class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardProps(delegatedProps)

const context = useVueOTPContext()

const slot = computed(() => context?.value.slots[props.index])
</script>

<template>
  <div
    v-bind="forwarded"
    data-slot="input-otp-slot"
    :data-active="slot?.isActive"
    :class="cn('relative flex items-center justify-center data-[active=true]:z-10 bg-control border-border size-9 border-y border-r text-sm transition-colors outline-none first:rounded-l-lg first:border-l last:rounded-r-lg aria-invalid:border-destructive data-[active=true]:border-focus/50 data-[active=true]:ring-1 data-[active=true]:ring-focus/50 data-[active=true]:aria-invalid:ring-destructive/50', props.class)"
  >
    <span v-if="slot?.char" :key="slot.char" class="animate-in fade-in-0 zoom-in-75 slide-in-from-bottom-1 blur-in-2 duration-250 ease-(--ease-smooth)">{{ slot.char }}</span>
    <div v-if="slot?.hasFakeCaret" class="pointer-events-none absolute inset-0 flex items-center justify-center">
      <div class="animate-caret-blink bg-foreground h-4 w-px duration-1000" />
    </div>
  </div>
</template>
