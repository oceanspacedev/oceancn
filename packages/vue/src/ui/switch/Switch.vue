<script setup lang="ts">
import type { SwitchRootEmits, SwitchRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/utils"
import {
  SwitchRoot,
  SwitchThumb,
  useForwardPropsEmits,
} from "reka-ui"

const props = withDefaults(defineProps<SwitchRootProps & {
  class?: HTMLAttributes["class"]
  size?: "sm" | "default"
}>(), {
  size: "default",
})

const emits = defineEmits<SwitchRootEmits>()

const delegatedProps = reactiveOmit(props, "class", "size")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <SwitchRoot
    v-slot="slotProps"
    data-slot="switch"
    :data-size="size"
    v-bind="forwarded"
    :class="cn(
      'peer group/switch relative inline-flex items-center outline-none after:absolute after:-inset-x-3 after:-inset-y-2 data-disabled:cursor-not-allowed data-disabled:opacity-50 shrink-0 cursor-pointer rounded-[5px] border-0 ring-1 transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-ring supports-[corner-shape:squircle]:rounded-[10px] supports-[corner-shape:squircle]:[corner-shape:squircle] data-checked:bg-primary data-checked:ring-[color-mix(in_oklch,var(--primary),black_10%)] data-unchecked:bg-fill data-unchecked:ring-focus/15 dark:data-checked:ring-[color-mix(in_oklch,var(--primary),white_15%)] dark:data-unchecked:bg-[color-mix(in_oklch,var(--fill),white_15%)] dark:data-unchecked:ring-[color-mix(in_oklch,var(--fill),white_24%)] aria-invalid:ring-destructive data-[size=default]:h-4.5 data-[size=default]:w-9 data-[size=sm]:h-4 data-[size=sm]:w-8',
      props.class,
    )"
  >
    <SwitchThumb
      data-slot="switch-thumb"
      class="pointer-events-none block ring-0 rounded-[5px] bg-white shadow-[0_0_1px_0.5px_oklch(0%_0_0/0.12),0_1px_2px_oklch(0%_0_0/0.08)] transition-[translate,width,background-color] duration-250 ease-(--ease-smooth) [--stretch:0px] group-not-data-disabled/switch:group-active/switch:[--stretch:4px] supports-[corner-shape:squircle]:rounded-[10px] supports-[corner-shape:squircle]:[corner-shape:squircle] data-checked:translate-x-[calc(100%-2*var(--stretch))] rtl:data-checked:translate-x-[calc(-100%+2*var(--stretch))] data-unchecked:translate-x-0 dark:data-checked:bg-[color-mix(in_oklch,var(--primary),white_60%)] dark:data-unchecked:bg-card group-data-[size=default]/switch:h-4.5 group-data-[size=default]/switch:w-[calc(--spacing(4.5)+var(--stretch))] group-data-[size=sm]/switch:h-4 group-data-[size=sm]/switch:w-[calc(--spacing(4)+var(--stretch))]"
    >
      <slot name="thumb" v-bind="slotProps" />
    </SwitchThumb>
  </SwitchRoot>
</template>
