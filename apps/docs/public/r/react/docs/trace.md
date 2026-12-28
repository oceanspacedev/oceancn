# Trace (React)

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

```tsx
import { FileTextIcon, MagnifyingGlassIcon, PencilSimpleIcon } from "@phosphor-icons/react"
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

export default function TraceDemo() {
  return (
    <Trace className="w-full max-w-sm">
      <TraceCollapsible defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <MagnifyingGlassIcon />
            </TraceIcon>
            <TraceTitle>Mencari pesanan yang terlambat</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent className="flex flex-wrap gap-1.5">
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
  )
}
```

### Status langkah

```tsx
import { CheckIcon, PencilSimpleIcon, WarningCircleIcon } from "@phosphor-icons/react"
import { Trace, TraceIcon, TraceLine, TraceTitle } from "@/components/ui/trace"

export default function Contoh() {
  return (
    <Trace className="w-full max-w-sm">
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
  )
}
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| TraceLine | `status` | `"running" \| "error" \| "pending"` |  | Status langkah |
