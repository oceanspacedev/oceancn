# Tooltip (React)

Keterangan singkat saat kursor diarahkan.

Pasang: `npx -y oceancn@latest add tooltip`

```ts
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/components/ui/tooltip"
```

## Contoh

```tsx
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

export default function TooltipDemo() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<Button variant="secondary" />}>Arahkan kursor</TooltipTrigger>
        <TooltipContent>Terakhir disimpan 2 menit lalu</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
```

### Di tombol ikon

Tooltip melengkapi `aria-label`, bukan menggantikannya.

```tsx
import { DownloadSimpleIcon } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export default function Contoh() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger aria-label="Unduh" render={<Button variant="ghost" size="icon" />}>
          <DownloadSimpleIcon />
        </TooltipTrigger>
        <TooltipContent side="right">Unduh laporan</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
```

## Referensi

- Keadaan awal: `defaultOpen`
- Baca dan ubah dari kode: `open, onOpenChange`

Properti lain diteruskan ke Base UI: https://base-ui.com/react/components/tooltip
