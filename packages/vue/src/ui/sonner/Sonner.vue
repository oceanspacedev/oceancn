<script lang="ts" setup>
import type { ToasterProps } from "vue-sonner"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/utils"
import { Toaster as Sonner } from "vue-sonner"
import "vue-sonner/style.css"
import { PhCheckCircle, PhInfo, PhSpinnerGap, PhWarning, PhXCircle, PhX } from "@phosphor-icons/vue"

const props = defineProps<ToasterProps>()
const delegatedProps = reactiveOmit(props, "class", "toastOptions")
</script>

<template>
  <Sonner
    :class="cn('toaster group', props.class)"
    :style="{
      '--normal-bg': 'var(--popover)',
      '--normal-text': 'var(--popover-foreground)',
      '--normal-border': 'var(--border)',
      '--border-radius': 'var(--radius)',
      '--gray2': 'hsl(var(--popover) / 0.9)',
      '--gray3': 'var(--border)',
      '--gray4': 'var(--border)',
      '--gray5': 'var(--border)',
      '--gray12': 'var(--popover-foreground)',
    }"
    :toast-options="props.toastOptions ?? {
      classes: {
        toast: 'rounded-xl! border-border! bg-popover! text-popover-foreground! shadow-lg! data-[type=error]:border-destructive/40! data-[type=error]:text-destructive-text! data-[type=info]:border-info/40! data-[type=info]:text-info-text! data-[type=success]:border-success/40! data-[type=success]:text-success-text! data-[type=warning]:border-warning/40! data-[type=warning]:text-warning-text! **:data-description:text-muted-foreground! **:data-[slot=toast-title]:font-semibold [&:is([data-type=success],[data-type=info],[data-type=warning],[data-type=error])_:is([data-description],[data-icon],[data-slot=toast-description],[data-slot=toast-icon]>svg)]:text-current!',
      },
    }"
    v-bind="delegatedProps"
  >
    <template #success-icon>
      <PhCheckCircle class="size-4" />
    </template>
    <template #info-icon>
      <PhInfo class="size-4" />
    </template>
    <template #warning-icon>
      <PhWarning class="size-4" />
    </template>
    <template #error-icon>
      <PhXCircle class="size-4" />
    </template>
    <template #loading-icon>
      <div>
        <PhSpinnerGap class="size-4 animate-spin" />
      </div>
    </template>
    <template #close-icon>
      <PhX class="size-4" />
    </template>
  </Sonner>
</template>
