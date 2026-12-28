<script setup lang="ts">
import type { WithClassAsProps } from "./interface"
import type { ButtonVariants } from "../button"
import { cn } from "../../lib/utils"
import { PhCaretLeft } from "@phosphor-icons/vue"
import { Button } from "../button"
import { useCarousel } from "./useCarousel"

const props = withDefaults(defineProps<{
  variant?: ButtonVariants["variant"]
  size?: ButtonVariants["size"]
}
& WithClassAsProps>(), {
  variant: "outline",
  size: "icon-sm",
})

const { orientation, canScrollPrev, scrollPrev } = useCarousel()
</script>

<template>
  <Button
    data-slot="carousel-previous"
    :disabled="!canScrollPrev"
    :class="cn(
      'absolute touch-manipulation bg-card rounded-full shadow-xs',
      orientation === 'horizontal'
        ? 'inset-y-0 -left-12 my-auto'
        : '-top-12 left-1/2 -translate-x-1/2 rotate-90',
      props.class,
    )"
    :variant="variant"
    :size="size"
    @click="scrollPrev"
  >
    <slot>
      <PhCaretLeft class="rtl:rotate-180" />
      <span class="sr-only">Previous slide</span>
    </slot>
  </Button>
</template>
