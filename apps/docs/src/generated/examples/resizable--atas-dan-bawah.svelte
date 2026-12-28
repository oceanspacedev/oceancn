<script lang="ts">
  import {
    ResizableHandle,
    ResizablePanel,
    ResizablePanelGroup,
  } from "@oceanui/svelte/resizable"
</script>

<ResizablePanelGroup orientation="vertical" class="border-border h-56 w-full max-w-sm rounded-lg border">
  <ResizablePanel>
    <div class="flex h-full items-center justify-center text-sm">Peta</div>
  </ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel>
    <div class="flex h-full items-center justify-center text-sm">Daftar alamat</div>
  </ResizablePanel>
</ResizablePanelGroup>
