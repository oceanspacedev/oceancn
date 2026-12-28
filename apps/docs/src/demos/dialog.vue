<script setup lang="ts">
import { Button } from "@oceanui/vue/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@oceanui/vue/dialog"
import { Field, FieldLabel } from "@oceanui/vue/field"
import { Input } from "@oceanui/vue/input"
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
