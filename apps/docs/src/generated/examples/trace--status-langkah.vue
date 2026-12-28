<script setup lang="ts">
import { PhCheck, PhPencilSimple, PhWarningCircle } from "@phosphor-icons/vue"
import { Trace, TraceIcon, TraceLine, TraceTitle } from "@oceanui/vue/trace"
</script>

<template>
  <Trace class="w-full max-w-sm">
    <TraceLine>
      <TraceIcon>
        <PhCheck />
      </TraceIcon>
      <TraceTitle>Data diambil</TraceTitle>
    </TraceLine>
    <TraceLine status="error">
      <TraceIcon>
        <PhWarningCircle />
      </TraceIcon>
      <TraceTitle>Ongkos kirim tidak ditemukan</TraceTitle>
    </TraceLine>
    <TraceLine status="pending">
      <TraceIcon>
        <PhPencilSimple />
      </TraceIcon>
      <TraceTitle>Menulis laporan</TraceTitle>
    </TraceLine>
  </Trace>
</template>
