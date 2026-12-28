<script lang="ts">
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
  } from "@oceancn/svelte/alert-dialog"
  import { buttonVariants } from "@oceancn/svelte/button"
</script>

<AlertDialog>
  <AlertDialogTrigger class={buttonVariants({ variant: "secondary" })}>Keluar</AlertDialogTrigger>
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
