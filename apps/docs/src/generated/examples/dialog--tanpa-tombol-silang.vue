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
</script>

<template>
  <Dialog>
    <DialogTrigger as-child><Button variant="secondary">Lihat kode undangan</Button></DialogTrigger>
    <DialogContent :show-close-button="false">
      <DialogHeader>
        <DialogTitle>Kode undangan</DialogTitle>
        <DialogDescription>Berlaku sampai hari Jumat.</DialogDescription>
      </DialogHeader>
      <p class="text-2xl font-semibold tracking-widest">LAUT-204</p>
      <DialogFooter>
        <DialogClose as-child><Button>Selesai</Button></DialogClose>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
