<script setup lang="ts">
import type { ComboboxEmptyProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/utils"
import { ComboboxEmpty } from "reka-ui"

const props = defineProps<ComboboxEmptyProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <ComboboxEmpty
    data-slot="combobox-empty"
    v-bind="delegatedProps"
    :class="cn('text-muted-foreground hidden w-full justify-center px-4 py-3 text-center text-[13px] group-data-empty/combobox-content:flex', props.class)"
  >
    <slot />
  </ComboboxEmpty>
</template>
