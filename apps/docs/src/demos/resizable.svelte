<script lang="ts">
  import { ResizableHandle, ResizablePane, ResizablePaneGroup } from "@oceanui/svelte/resizable"
</script>

<ResizablePaneGroup direction="horizontal" class="border-border h-56 w-full max-w-lg rounded-lg border">
  <ResizablePane defaultSize={35} minSize={20}>
    <div class="flex h-full items-center justify-center p-4 text-sm font-medium">Daftar</div>
  </ResizablePane>
  <ResizableHandle withHandle />
  <ResizablePane defaultSize={65} minSize={30}>
    <ResizablePaneGroup direction="vertical">
      <ResizablePane defaultSize={60}>
        <div class="flex h-full items-center justify-center p-4 text-sm font-medium">Isi</div>
      </ResizablePane>
      <ResizableHandle />
      <ResizablePane defaultSize={40}>
        <div class="flex h-full items-center justify-center p-4 text-sm font-medium">Catatan</div>
      </ResizablePane>
    </ResizablePaneGroup>
  </ResizablePane>
</ResizablePaneGroup>
