# Popover (Svelte)

Konten tambahan yang menempel pada pemicunya.

Pasang: `npx -y oceancn@latest add popover`

```ts
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
```

## Contoh

```svelte
<script lang="ts">
  import { buttonVariants } from "@/components/ui/button"
  import { Input } from "@/components/ui/input"
  import {
    Popover,
    PopoverContent,
    PopoverDescription,
    PopoverHeader,
    PopoverTitle,
    PopoverTrigger,
  } from "@/components/ui/popover"
</script>

<Popover>
  <PopoverTrigger class={buttonVariants({ variant: "secondary" })}>Bagikan</PopoverTrigger>
  <PopoverContent>
    <PopoverHeader>
      <PopoverTitle>Bagikan laporan</PopoverTitle>
      <PopoverDescription>Siapa pun yang punya tautan bisa melihatnya.</PopoverDescription>
    </PopoverHeader>
    <Input aria-label="Tautan" readonly value="contoh.com/r/8f2k" />
  </PopoverContent>
</Popover>
```

### Rata akhir

```svelte
<script lang="ts">
  import { buttonVariants } from "@/components/ui/button"
  import {
    Popover,
    PopoverContent,
    PopoverDescription,
    PopoverHeader,
    PopoverTitle,
    PopoverTrigger,
  } from "@/components/ui/popover"
</script>

<Popover>
  <PopoverTrigger class={buttonVariants({ variant: "secondary" })}>Tentang angka ini</PopoverTrigger>
  <PopoverContent align="end" class="w-64">
    <PopoverHeader>
      <PopoverTitle>Pendapatan bersih</PopoverTitle>
      <PopoverDescription>Sudah dikurangi pengembalian dana dan biaya bank.</PopoverDescription>
    </PopoverHeader>
  </PopoverContent>
</Popover>
```

## Referensi

- Keadaan awal: `open`
- Baca dan ubah dari kode: `bind:open`

Properti lain diteruskan ke Bits UI: https://bits-ui.com/docs/components/popover
