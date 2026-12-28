<script lang="ts">
  import { buttonVariants } from "@oceancn/svelte/button"
  import { Checkbox } from "@oceancn/svelte/checkbox"
  import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
  } from "@oceancn/svelte/drawer"
  import { Label } from "@oceancn/svelte/label"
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
