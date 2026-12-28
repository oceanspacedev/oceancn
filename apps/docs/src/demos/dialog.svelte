<script lang="ts">
  import { Button, buttonVariants } from "@oceanui/svelte/button"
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
  import { Field, FieldLabel } from "@oceanui/svelte/field"
  import { Input } from "@oceanui/svelte/input"
</script>

<Dialog>
  <DialogTrigger class={buttonVariants({ variant: "secondary" })}>Ubah profil</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Ubah profil</DialogTitle>
      <DialogDescription>Nama ini terlihat oleh anggota tim Anda.</DialogDescription>
    </DialogHeader>
    <Field>
      <FieldLabel for="nama-profil-svelte">Nama</FieldLabel>
      <Input id="nama-profil-svelte" value="Rina Amalia" />
    </Field>
    <DialogFooter>
      <DialogClose class={buttonVariants({ variant: "secondary" })}>Batal</DialogClose>
      <Button>Simpan</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
