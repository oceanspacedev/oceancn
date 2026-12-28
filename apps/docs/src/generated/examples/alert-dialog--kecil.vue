<script setup lang="ts">
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@oceanui/vue/alert-dialog"
import { Button } from "@oceanui/vue/button"
</script>

<template>
  <AlertDialog>
    <AlertDialogTrigger as-child><Button variant="secondary">Keluar</Button></AlertDialogTrigger>
    <AlertDialogContent size="sm">
      <AlertDialogHeader>
        <AlertDialogTitle>Keluar dari akun?</AlertDialogTitle>
        <AlertDialogDescription>Draf yang belum disimpan akan hilang.</AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel>Batal</AlertDialogCancel>
        <AlertDialogAction>Keluar</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</template>
