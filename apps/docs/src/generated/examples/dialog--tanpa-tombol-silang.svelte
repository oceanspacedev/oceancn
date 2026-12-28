<script lang="ts">
  import { buttonVariants } from "@oceanui/svelte/button"
  import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
  } from "@oceanui/svelte/dialog"
</script>

<Dialog>
  <DialogTrigger class={buttonVariants({ variant: "secondary" })}>Lihat kode undangan</DialogTrigger>
  <DialogContent showCloseButton={false}>
    <DialogHeader>
      <DialogTitle>Kode undangan</DialogTitle>
      <DialogDescription>Berlaku sampai hari Jumat.</DialogDescription>
    </DialogHeader>
    <p class="text-2xl font-semibold tracking-widest">LAUT-204</p>
    <DialogFooter>
      <DialogClose class={buttonVariants()}>Selesai</DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>
