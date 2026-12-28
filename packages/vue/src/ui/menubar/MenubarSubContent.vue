<script setup lang="ts">
import type { MenubarSubContentEmits, MenubarSubContentProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/utils"
import {
  MenubarPortal,
  MenubarSubContent,
  useForwardPropsEmits,
} from "reka-ui"

defineOptions({
  inheritAttrs: false,
})

const props = defineProps<MenubarSubContentProps & { class?: HTMLAttributes["class"] }>()
const emits = defineEmits<MenubarSubContentEmits>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <MenubarPortal>
    <MenubarSubContent
      data-slot="menubar-sub-content"
      v-bind="{ ...$attrs, ...forwarded }"
      :class="
        cn(
          'z-50 origin-(--reka-menubar-content-transform-origin) overflow-hidden data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-98 data-open:zoom-in-96 data-[side=bottom]:slide-in-from-top-1 data-[side=left]:slide-in-from-right-1 data-[side=right]:slide-in-from-left-1 data-[side=top]:slide-in-from-bottom-1 ring-border bg-popover text-popover-foreground min-w-36 rounded-lg border-0 p-1.5 shadow-lg ring-1 transition-none duration-200 ease-(--ease-smooth) data-closed:duration-150 supports-[anchor-scope:all]:glide supports-[anchor-scope:all]:has-data-highlighted:glide-on has-[[data-variant=destructive][data-highlighted]]:[--glide:color-mix(in_oklab,var(--destructive)_5%,transparent)] dark:has-[[data-variant=destructive][data-highlighted]]:[--glide:color-mix(in_oklab,var(--destructive)_15%,transparent)]',
          props.class,
        )
      "
    >
      <slot />
    </MenubarSubContent>
  </MenubarPortal>
</template>
