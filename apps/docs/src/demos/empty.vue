<script setup lang="ts">
import { PhFolderOpen } from "@phosphor-icons/vue"
import { Button } from "@oceancn/vue/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@oceancn/vue/empty"
</script>

<template>
  <Empty>
    <EmptyHeader>
      <EmptyMedia variant="icon">
        <PhFolderOpen />
      </EmptyMedia>
      <EmptyTitle>Belum ada proyek</EmptyTitle>
      <EmptyDescription>Buat proyek pertama untuk mulai mengundang tim.</EmptyDescription>
    </EmptyHeader>
    <EmptyContent>
      <Button>Buat proyek</Button>
    </EmptyContent>
  </Empty>
</template>
