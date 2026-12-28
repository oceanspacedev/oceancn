<script setup lang="ts">
import { Button } from "@oceancn/vue/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@oceancn/vue/dialog"
import { Field, FieldLabel } from "@oceancn/vue/field"
import { Input } from "@oceancn/vue/input"
</script>

<template>
  <Dialog>
    <DialogTrigger as-child><Button variant="secondary">Ubah profil</Button></DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Ubah profil</DialogTitle>
        <DialogDescription>Nama ini terlihat oleh anggota tim Anda.</DialogDescription>
      </DialogHeader>
      <Field>
        <FieldLabel for="nama-profil-vue">Nama</FieldLabel>
        <Input id="nama-profil-vue" default-value="Rina Amalia" />
      </Field>
      <DialogFooter>
        <DialogClose as-child><Button variant="secondary">Batal</Button></DialogClose>
        <Button>Simpan</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
