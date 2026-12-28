<script setup lang="ts">
import type { ListboxFilterProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/utils"
import { ListboxFilter, useForwardProps } from "reka-ui"
import { PhMagnifyingGlass } from "@phosphor-icons/vue"
import { InputGroup, InputGroupAddon } from "../input-group"
import { useCommand } from "."

defineOptions({
  inheritAttrs: false,
})

const props = defineProps<ListboxFilterProps & {
  class?: HTMLAttributes["class"]
}>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)

const { filterState } = useCommand()
</script>

<template>
  <div
    data-slot="command-input-wrapper"
    class="border-hairline border-b p-0"
  >
    <InputGroup class="h-11! rounded-none! border-0! bg-transparent! px-1 shadow-none! ring-0!">
      <ListboxFilter
        v-bind="{ ...forwardedProps, ...$attrs }"
        v-model="filterState.search"
        data-slot="command-input"
        :class="cn('outline-hidden disabled:cursor-not-allowed disabled:opacity-50 placeholder:text-placeholder h-5 w-full bg-transparent py-0 text-sm', props.class)"
      />
      <InputGroupAddon>
        <PhMagnifyingGlass class="text-muted-foreground size-4 shrink-0" />
      </InputGroupAddon>
    </InputGroup>
  </div>
</template>
