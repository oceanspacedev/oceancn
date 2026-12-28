<script lang="ts">
  import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@oceanui/svelte/resizable"
</script>

<ResizablePanelGroup orientation="horizontal" class="border-border h-56 w-full max-w-lg rounded-lg border">
  <ResizablePanel defaultSize={35} minSize={20}>
    <div class="flex h-full items-center justify-center p-4 text-sm font-medium">Daftar</div>
  </ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel defaultSize={65} minSize={30}>
    <ResizablePanelGroup orientation="vertical">
      <ResizablePanel defaultSize={60}>
        <div class="flex h-full items-center justify-center p-4 text-sm font-medium">Isi</div>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize={40}>
        <div class="flex h-full items-center justify-center p-4 text-sm font-medium">Catatan</div>
      </ResizablePanel>
    </ResizablePanelGroup>
  </ResizablePanel>
</ResizablePanelGroup>
