# Resizable (Vue)

Panel yang lebarnya bisa diubah.

Pasang: `npx -y oceancn@latest add resizable`

```ts
import { ResizableHandle } from "@/components/ui/resizable"
```

## Contoh

```vue
<script setup lang="ts">
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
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
```

### Atas dan bawah

```vue
<script setup lang="ts">
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"
</script>

<template>
  <ResizablePanelGroup orientation="vertical" class="border-border h-56 w-full max-w-sm rounded-lg border">
    <ResizablePanel>
      <div class="flex h-full items-center justify-center text-sm">Peta</div>
    </ResizablePanel>
    <ResizableHandle with-handle />
    <ResizablePanel>
      <div class="flex h-full items-center justify-center text-sm">Daftar alamat</div>
    </ResizablePanel>
  </ResizablePanelGroup>
</template>
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| ResizableHandle | `withHandle` | `boolean` |  | Tampilkan pegangan |
