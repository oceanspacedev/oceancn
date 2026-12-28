<script setup lang="ts">
import { PhMagnifyingGlass } from "@phosphor-icons/vue"
import { Button } from "@oceanui/vue/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@oceanui/vue/empty"
</script>

<template>
  <Empty>
    <EmptyHeader>
      <EmptyMedia variant="icon">
        <PhMagnifyingGlass />
      </EmptyMedia>
      <EmptyTitle>Tidak ada yang cocok</EmptyTitle>
      <EmptyDescription>Coba kata lain, atau hapus filternya.</EmptyDescription>
    </EmptyHeader>
    <EmptyContent>
      <Button variant="secondary">Hapus filter</Button>
    </EmptyContent>
  </Empty>
</template>
