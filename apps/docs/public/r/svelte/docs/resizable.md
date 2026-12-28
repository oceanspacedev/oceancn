# Resizable (Svelte)

Panel yang lebarnya bisa diubah.

Pasang: `npx -y oceancn@latest add resizable`

```ts
import { ResizableHandle } from "@/components/ui/resizable"
```

## Contoh

```svelte
<script lang="ts">
  import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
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
```

### Atas dan bawah

```svelte
<script lang="ts">
  import {
    ResizableHandle,
    ResizablePanel,
    ResizablePanelGroup,
  } from "@/components/ui/resizable"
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
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| ResizableHandle | `withHandle` | `boolean` |  | Tampilkan pegangan |
