# Trace (Vue)

Langkah yang dikerjakan sebuah agen.

Pasang: `npx -y oceancn@latest add trace`

```ts
import {
  Trace,
  TraceLine,
  TraceIcon,
  TraceTitle,
  TraceDescription,
  TraceCollapsible,
  TraceCollapsibleTrigger,
  TraceCollapsibleContent,
} from "@/components/ui/trace"
```

## Contoh

```vue
<script setup lang="ts">
import { PhFileText, PhMagnifyingGlass, PhPencilSimple } from "@phosphor-icons/vue"
import { Badge } from "@/components/ui/badge"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace"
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
```

### Status langkah

```vue
<script setup lang="ts">
import { PhCheck, PhPencilSimple, PhWarningCircle } from "@phosphor-icons/vue"
import { Trace, TraceIcon, TraceLine, TraceTitle } from "@/components/ui/trace"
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
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| TraceLine | `status` | `"running" \| "error" \| "pending"` |  | Status langkah |
