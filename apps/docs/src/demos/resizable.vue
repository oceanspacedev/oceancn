<script setup lang="ts">
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@oceanui/vue/resizable"
</script>

<template>
  <ResizablePanelGroup orientation="horizontal" class="border-border h-56 w-full max-w-lg rounded-lg border">
    <ResizablePanel :default-size="35" :min-size="20">
      <div class="flex h-full items-center justify-center p-4 text-sm font-medium">Daftar</div>
    </ResizablePanel>
    <ResizableHandle with-handle />
    <ResizablePanel :default-size="65" :min-size="30">
      <ResizablePanelGroup orientation="vertical">
        <ResizablePanel :default-size="60">
          <div class="flex h-full items-center justify-center p-4 text-sm font-medium">Isi</div>
        </ResizablePanel>
        <ResizableHandle />
        <ResizablePanel :default-size="40">
          <div class="flex h-full items-center justify-center p-4 text-sm font-medium">Catatan</div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </ResizablePanel>
  </ResizablePanelGroup>
</template>
