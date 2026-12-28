<script lang="ts">
  import { buttonVariants } from "@oceancn/svelte/button"
  import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
  } from "@oceancn/svelte/sheet"
</script>

<div class="flex flex-wrap gap-2">
  <Sheet>
    <SheetTrigger class={buttonVariants({ variant: "secondary" })}>Dari kiri</SheetTrigger>
    <SheetContent side="left">
      <SheetHeader>
        <SheetTitle>Dari kiri</SheetTitle>
        <SheetDescription>Panel ini masuk dari tepi yang Anda pilih.</SheetDescription>
      </SheetHeader>
    </SheetContent>
  </Sheet>
  <Sheet>
    <SheetTrigger class={buttonVariants({ variant: "secondary" })}>Dari bawah</SheetTrigger>
    <SheetContent side="bottom">
      <SheetHeader>
        <SheetTitle>Dari bawah</SheetTitle>
        <SheetDescription>Panel ini masuk dari tepi yang Anda pilih.</SheetDescription>
      </SheetHeader>
    </SheetContent>
  </Sheet>
</div>
