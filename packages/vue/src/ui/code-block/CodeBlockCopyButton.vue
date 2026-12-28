<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import type { ButtonVariants } from "../button"
import { useClipboard } from "@vueuse/core"
import { cn } from "../../lib/utils"
import { PhCheck, PhCopy } from "@phosphor-icons/vue"
import { Button } from "../button"

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<PrimitiveProps & {
  value: string
  variant?: ButtonVariants["variant"]
  size?: ButtonVariants["size"]
  class?: HTMLAttributes["class"]
}>(), {
  as: "button",
  variant: "ghost",
  size: "icon-xs",
})

const { copy, copied } = useClipboard({ copiedDuring: 2000, legacy: true })
</script>

<template>
  <Button
    v-bind="$attrs"
    data-slot="code-block-copy-button"
    :data-copied="copied || undefined"
    :as="as"
    :as-child="asChild"
    :variant="variant"
    :size="size"
    :aria-label="copied ? 'Copied' : 'Copy'"
    :class="cn('data-copied:[&>svg]:animate-in data-copied:[&>svg]:fade-in-0 data-copied:[&>svg]:zoom-in-50 data-copied:[&>svg]:blur-in-2 data-copied:[&>svg]:duration-200 data-copied:[&>svg]:ease-(--ease-smooth)', props.class)"
    @click="copy(props.value)"
  >
    <PhCheck v-if="copied" />
    <PhCopy v-else />
  </Button>
  <span aria-live="polite" class="sr-only">{{ copied ? "Copied" : "" }}</span>
</template>
