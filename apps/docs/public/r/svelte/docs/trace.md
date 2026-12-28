# Trace (Svelte)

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

```svelte
<script lang="ts">
  import FileTextIcon from "phosphor-svelte/lib/FileTextIcon"
  import MagnifyingGlassIcon from "phosphor-svelte/lib/MagnifyingGlassIcon"
  import PencilSimpleIcon from "phosphor-svelte/lib/PencilSimpleIcon"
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

<Trace class="w-full max-w-sm">
  <TraceCollapsible open>
    <TraceCollapsibleTrigger>
      <TraceLine>
        <TraceIcon>
          <MagnifyingGlassIcon />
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
      <FileTextIcon />
    </TraceIcon>
    <TraceTitle>Membaca 12 catatan kurir</TraceTitle>
  </TraceLine>
  <TraceLine status="running">
    <TraceIcon>
      <PencilSimpleIcon />
    </TraceIcon>
    <TraceTitle>Menulis ringkasan</TraceTitle>
  </TraceLine>
</Trace>
```

### Status langkah

```svelte
<script lang="ts">
  import CheckIcon from "phosphor-svelte/lib/CheckIcon"
  import PencilSimpleIcon from "phosphor-svelte/lib/PencilSimpleIcon"
  import WarningCircleIcon from "phosphor-svelte/lib/WarningCircleIcon"
  import { Trace, TraceIcon, TraceLine, TraceTitle } from "@/components/ui/trace"
</script>

<Trace class="w-full max-w-sm">
  <TraceLine>
    <TraceIcon>
      <CheckIcon />
    </TraceIcon>
    <TraceTitle>Data diambil</TraceTitle>
  </TraceLine>
  <TraceLine status="error">
    <TraceIcon>
      <WarningCircleIcon />
    </TraceIcon>
    <TraceTitle>Ongkos kirim tidak ditemukan</TraceTitle>
  </TraceLine>
  <TraceLine status="pending">
    <TraceIcon>
      <PencilSimpleIcon />
    </TraceIcon>
    <TraceTitle>Menulis laporan</TraceTitle>
  </TraceLine>
</Trace>
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| TraceLine | `status` | `"running" \| "error" \| "pending"` |  | Status langkah |
