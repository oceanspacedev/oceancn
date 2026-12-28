# Dropdown Menu (Svelte)

Daftar tindakan yang muncul dari sebuah tombol.

Pasang: `npx -y oceancn@latest add dropdown-menu`

```ts
import {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from "@/components/ui/dropdown-menu"
```

## Contoh

```svelte
<script lang="ts">
  import CopyIcon from "phosphor-svelte/lib/CopyIcon"
  import PencilSimpleIcon from "phosphor-svelte/lib/PencilSimpleIcon"
  import TrashIcon from "phosphor-svelte/lib/TrashIcon"
  import { buttonVariants } from "@/components/ui/button"
  import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuShortcut,
    DropdownMenuTrigger,
  } from "@/components/ui/dropdown-menu"
</script>

<DropdownMenu>
  <DropdownMenuTrigger class={buttonVariants({ variant: "secondary" })}>Tindakan</DropdownMenuTrigger>
  <DropdownMenuContent class="w-52" align="start">
    <DropdownMenuGroup>
      <DropdownMenuLabel>Proyek</DropdownMenuLabel>
      <DropdownMenuItem>
        <PencilSimpleIcon />
        Ganti nama
        <DropdownMenuShortcut>⌘R</DropdownMenuShortcut>
      </DropdownMenuItem>
      <DropdownMenuItem>
        <CopyIcon />
        Duplikat
        <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
      </DropdownMenuItem>
    </DropdownMenuGroup>
    <DropdownMenuSeparator />
    <DropdownMenuItem variant="destructive">
      <TrashIcon />
      Hapus
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

### Tombol opsi

Pola umum di ujung baris tabel atau kartu.

```svelte
<script lang="ts">
  import DotsThreeIcon from "phosphor-svelte/lib/DotsThreeIcon"
  import { buttonVariants } from "@/components/ui/button"
  import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
  } from "@/components/ui/dropdown-menu"
</script>

<DropdownMenu>
  <DropdownMenuTrigger class={buttonVariants({ variant: "ghost", size: "icon" })} aria-label="Opsi">
    <DotsThreeIcon />
  </DropdownMenuTrigger>
  <DropdownMenuContent align="end" class="w-44">
    <DropdownMenuItem>Buka</DropdownMenuItem>
    <DropdownMenuItem>Bagikan</DropdownMenuItem>
    <DropdownMenuItem disabled>Pindahkan</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem variant="destructive">Hapus</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

## Referensi

- Keadaan awal: `open`
- Baca dan ubah dari kode: `bind:open`

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| DropdownMenuLabel | `inset` | `boolean` |  | Beri ruang di kiri, sejajar dengan item yang punya ikon |
| DropdownMenuItem | `inset` | `boolean` |  | Beri ruang di kiri, sejajar dengan item yang punya ikon |
| DropdownMenuItem | `variant` | `"default" \| "destructive"` | `default` | Gaya tampilan |
| DropdownMenuSubTrigger | `inset` | `boolean` |  | Beri ruang di kiri, sejajar dengan item yang punya ikon |
| DropdownMenuCheckboxItem | `inset` | `boolean` |  | Beri ruang di kiri, sejajar dengan item yang punya ikon |
| DropdownMenuRadioItem | `inset` | `boolean` |  | Beri ruang di kiri, sejajar dengan item yang punya ikon |

Properti lain diteruskan ke Bits UI: https://bits-ui.com/docs/components/dropdown-menu
