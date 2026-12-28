<script setup lang="ts">
import { Bubble, BubbleContent } from "@oceanui/vue/bubble"
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-3">
    <Bubble>
      <BubbleContent>Standar</BubbleContent>
    </Bubble>
    <Bubble variant="secondary">
      <BubbleContent>Sekunder</BubbleContent>
    </Bubble>
    <Bubble variant="muted">
      <BubbleContent>Redup</BubbleContent>
    </Bubble>
    <Bubble variant="outline">
      <BubbleContent>Garis tepi</BubbleContent>
    </Bubble>
    <Bubble variant="destructive">
      <BubbleContent>Gagal terkirim</BubbleContent>
    </Bubble>
  </div>
</template>
