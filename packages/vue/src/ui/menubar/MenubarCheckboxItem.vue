<script setup lang="ts">
import type { MenubarCheckboxItemEmits, MenubarCheckboxItemProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/utils"
import {
  MenubarCheckboxItem,
  MenubarItemIndicator,
  useForwardPropsEmits,
} from "reka-ui"
import { PhCheck } from "@phosphor-icons/vue"

const props = defineProps<MenubarCheckboxItemProps & { class?: HTMLAttributes["class"] }>()
const emits = defineEmits<MenubarCheckboxItemEmits>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <MenubarCheckboxItem
    data-slot="menubar-checkbox-item"
    v-bind="forwarded"
    :class="cn(
      'relative flex cursor-default items-center outline-hidden select-none data-disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 gap-2 rounded-md py-1.5 pr-2 pl-8 text-sm focus:bg-accent focus:text-accent-foreground data-disabled:opacity-50 data-inset:pl-8 [&_svg:not([class*=size-])]:size-4 supports-[anchor-scope:all]:data-highlighted:glide-to',
      props.class,
    )"
  >
    <span class="pointer-events-none absolute flex items-center justify-center left-2 size-4 [&_svg:not([class*=size-])]:size-4">
      <MenubarItemIndicator>
        <slot name="indicator-icon">
          <PhCheck />
        </slot>
      </MenubarItemIndicator>
    </span>
    <slot />
  </MenubarCheckboxItem>
</template>
