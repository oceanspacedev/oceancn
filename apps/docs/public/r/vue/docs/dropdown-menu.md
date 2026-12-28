# Dropdown Menu (Vue)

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

```vue
<script setup lang="ts">
import { PhCopy, PhPencilSimple, PhTrash } from "@phosphor-icons/vue"
import { Button } from "@/components/ui/button"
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

<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child><Button variant="secondary">Tindakan</Button></DropdownMenuTrigger>
    <DropdownMenuContent class="w-52" align="start">
      <DropdownMenuGroup>
        <DropdownMenuLabel>Proyek</DropdownMenuLabel>
        <DropdownMenuItem>
          <PhPencilSimple />
          Ganti nama
          <DropdownMenuShortcut>⌘R</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <PhCopy />
          Duplikat
          <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuItem variant="destructive">
        <PhTrash />
        Hapus
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
```

### Tombol opsi

Pola umum di ujung baris tabel atau kartu.

```vue
<script setup lang="ts">
import { PhDotsThree } from "@phosphor-icons/vue"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child><Button variant="ghost" size="icon" aria-label="Opsi">
      <PhDotsThree />
    </Button></DropdownMenuTrigger>
    <DropdownMenuContent align="end" class="w-44">
      <DropdownMenuItem>Buka</DropdownMenuItem>
      <DropdownMenuItem>Bagikan</DropdownMenuItem>
      <DropdownMenuItem disabled>Pindahkan</DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem variant="destructive">Hapus</DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
```

## Referensi

- Keadaan awal: `default-open`
- Baca dan ubah dari kode: `v-model:open`

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| DropdownMenuLabel | `inset` | `boolean` |  | Beri ruang di kiri, sejajar dengan item yang punya ikon |
| DropdownMenuItem | `inset` | `boolean` |  | Beri ruang di kiri, sejajar dengan item yang punya ikon |
| DropdownMenuItem | `variant` | `"default" \| "destructive"` | `default` | Gaya tampilan |
| DropdownMenuSubTrigger | `inset` | `boolean` |  | Beri ruang di kiri, sejajar dengan item yang punya ikon |
| DropdownMenuCheckboxItem | `inset` | `boolean` |  | Beri ruang di kiri, sejajar dengan item yang punya ikon |
| DropdownMenuRadioItem | `inset` | `boolean` |  | Beri ruang di kiri, sejajar dengan item yang punya ikon |

Properti lain diteruskan ke Reka UI: https://reka-ui.com/docs/components/dropdown-menu
