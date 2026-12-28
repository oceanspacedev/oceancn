<script setup lang="ts">
import type { Direction } from "./index"
import { ConfigProvider, injectConfigProviderContext } from "reka-ui"

withDefaults(defineProps<{ direction?: Direction }>(), { direction: "ltr" })

// ConfigProvider resets every setting it is not given, so pass on those of a parent.
const parent = injectConfigProviderContext(null)
</script>

<template>
  <ConfigProvider
    :dir="direction"
    :locale="parent?.locale?.value"
    :scroll-body="parent?.scrollBody?.value"
    :nonce="parent?.nonce?.value"
    :teleport-to="parent?.teleportTo?.value"
    :use-id="parent?.useId"
  >
    <slot />
  </ConfigProvider>
</template>
