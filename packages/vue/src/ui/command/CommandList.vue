<script setup lang="ts">
import type { ListboxContentProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/utils"
import { ListboxContent, useForwardProps } from "reka-ui"

const props = defineProps<ListboxContentProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardProps(delegatedProps)
</script>

<template>
  <ListboxContent
    data-slot="command-list"
    v-bind="forwarded"
    :class="cn('overflow-x-hidden overflow-y-auto no-scrollbar max-h-80 scroll-py-2 p-1 outline-none [--glide:var(--fill)] [--glide-radius:var(--radius)] supports-[anchor-scope:all]:glide supports-[anchor-scope:all]:has-data-highlighted:glide-on supports-[anchor-scope:all]:has-data-selected:glide-on', props.class)"
  >
    <div role="presentation">
      <slot />
    </div>
  </ListboxContent>
</template>
