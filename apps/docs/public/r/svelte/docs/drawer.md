# Drawer (Svelte)

Panel yang bisa ditarik, terutama untuk ponsel.

Pasang: `npx -y oceancn@latest add drawer`

```ts
import {
  Drawer,
  DrawerOverlay,
  DrawerTrigger,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
} from "@/components/ui/drawer"
```

## Contoh

```svelte
<script lang="ts">
  import { buttonVariants } from "@/components/ui/button"
  import { Checkbox } from "@/components/ui/checkbox"
  import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
  } from "@/components/ui/drawer"
  import { Label } from "@/components/ui/label"
</script>

<Drawer>
  <DrawerTrigger class={buttonVariants({ variant: "secondary" })}>Buka filter</DrawerTrigger>
  <DrawerContent>
    <div class="mx-auto w-full max-w-sm">
      <DrawerHeader>
        <DrawerTitle>Filter transaksi</DrawerTitle>
        <DrawerDescription>Tampilkan hanya transaksi yang Anda butuhkan.</DrawerDescription>
      </DrawerHeader>
      <div class="grid gap-3 p-4">
        <Label>
          <Checkbox checked />
          Pemasukan
        </Label>
        <Label>
          <Checkbox checked />
          Pengeluaran
        </Label>
        <Label>
          <Checkbox />
          Transfer antar rekening
        </Label>
      </div>
      <DrawerFooter>
        <DrawerClose class={buttonVariants({ variant: "default" })}>Terapkan</DrawerClose>
        <DrawerClose class={buttonVariants({ variant: "ghost" })}>Batal</DrawerClose>
      </DrawerFooter>
    </div>
  </DrawerContent>
</Drawer>
```

## Referensi

- Keadaan awal: `open`
- Baca dan ubah dari kode: `bind:open`
