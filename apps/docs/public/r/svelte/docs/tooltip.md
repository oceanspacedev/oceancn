# Tooltip (Svelte)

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

```svelte
<script lang="ts">
  import { buttonVariants } from "@/components/ui/button"
  import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
</script>

<TooltipProvider>
  <Tooltip>
    <TooltipTrigger class={buttonVariants({ variant: "secondary" })}>Arahkan kursor</TooltipTrigger>
    <TooltipContent>Terakhir disimpan 2 menit lalu</TooltipContent>
  </Tooltip>
</TooltipProvider>
```

### Di tombol ikon

Tooltip melengkapi `aria-label`, bukan menggantikannya.

```svelte
<script lang="ts">
  import DownloadSimpleIcon from "phosphor-svelte/lib/DownloadSimpleIcon"
  import { buttonVariants } from "@/components/ui/button"
  import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
  } from "@/components/ui/tooltip"
</script>

<TooltipProvider>
  <Tooltip>
    <TooltipTrigger class={buttonVariants({ variant: "ghost", size: "icon" })} aria-label="Unduh">
      <DownloadSimpleIcon />
    </TooltipTrigger>
    <TooltipContent side="right">Unduh laporan</TooltipContent>
  </Tooltip>
</TooltipProvider>
```

## Referensi

- Keadaan awal: `open`
- Baca dan ubah dari kode: `bind:open`

Properti lain diteruskan ke Bits UI: https://bits-ui.com/docs/components/tooltip
