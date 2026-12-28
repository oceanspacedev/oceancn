<script setup lang="ts">
import type { CheckboxRootEmits, CheckboxRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/utils"
import { CheckboxIndicator, CheckboxRoot, useForwardPropsEmits } from "reka-ui"
import { PhCheck, PhMinus } from "@phosphor-icons/vue"

const props = defineProps<CheckboxRootProps & { class?: HTMLAttributes["class"] }>()
const emits = defineEmits<CheckboxRootEmits>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <CheckboxRoot
    v-slot="slotProps"
    data-slot="checkbox"
    v-bind="forwarded"
    :class="cn('peer relative shrink-0 outline-none after:absolute after:-inset-x-3 after:-inset-y-2 disabled:cursor-not-allowed disabled:opacity-50 border-fill bg-card flex size-4 cursor-pointer items-center justify-center rounded-sm border transition-colors hover:border-focus/30 focus-visible:ring-2 focus-visible:ring-ring data-checked:border-contrast data-checked:bg-contrast data-checked:text-contrast-foreground data-indeterminate:border-contrast data-indeterminate:bg-contrast data-indeterminate:text-contrast-foreground data-[state=indeterminate]:border-contrast data-[state=indeterminate]:bg-contrast data-[state=indeterminate]:text-contrast-foreground aria-invalid:border-destructive group-has-disabled/field:opacity-50 dark:not-aria-invalid:aria-[checked=false]:border-border', props.class)"
  >
    <CheckboxIndicator
      data-slot="checkbox-indicator"
      class="grid place-content-center text-current transition-none [&>svg]:size-3 [&>svg]:[clip-path:inset(0)] [&>svg]:transition-[clip-path] [&>svg]:duration-250 [&>svg]:ease-(--ease-smooth) [&>svg]:starting:[clip-path:inset(0_100%_0_0)]"
    >
      <slot v-bind="slotProps">
        <PhMinus v-if="slotProps.state === 'indeterminate'" />
        <PhCheck v-else />
      </slot>
    </CheckboxIndicator>
  </CheckboxRoot>
</template>
