<script setup lang="ts">
import { PhFileText, PhMagnifyingGlass, PhPencilSimple } from "@phosphor-icons/vue"
import { Badge } from "@oceanui/vue/badge"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@oceanui/vue/trace"
</script>

<template>
  <Trace class="w-full max-w-sm">
    <TraceCollapsible default-open>
      <TraceCollapsibleTrigger>
        <TraceLine>
          <TraceIcon>
            <PhMagnifyingGlass />
          </TraceIcon>
          <TraceTitle>Mencari pesanan yang terlambat</TraceTitle>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent class="flex flex-wrap gap-1.5">
        <Badge variant="secondary">pesanan</Badge>
        <Badge variant="secondary">pengiriman</Badge>
      </TraceCollapsibleContent>
    </TraceCollapsible>
    <TraceLine>
      <TraceIcon>
        <PhFileText />
      </TraceIcon>
      <TraceTitle>Membaca 12 catatan kurir</TraceTitle>
    </TraceLine>
    <TraceLine status="running">
      <TraceIcon>
        <PhPencilSimple />
      </TraceIcon>
      <TraceTitle>Menulis ringkasan</TraceTitle>
    </TraceLine>
  </Trace>
</template>
