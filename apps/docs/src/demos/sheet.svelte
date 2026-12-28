<script lang="ts">
  import { Button, buttonVariants } from "@oceancn/svelte/button"
  import { Checkbox } from "@oceancn/svelte/checkbox"
  import { Label } from "@oceancn/svelte/label"
  import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
  } from "@oceancn/svelte/sheet"
</script>

<Sheet>
  <SheetTrigger class={buttonVariants({ variant: "secondary" })}>Buka filter</SheetTrigger>
  <SheetContent>
    <SheetHeader>
      <SheetTitle>Filter</SheetTitle>
      <SheetDescription>Persempit daftar proyek.</SheetDescription>
    </SheetHeader>
    <div class="grid gap-3 px-6">
      <Label>
        <Checkbox checked />
        Aktif
      </Label>
      <Label>
        <Checkbox />
        Diarsipkan
      </Label>
    </div>
    <SheetFooter>
      <Button>Terapkan</Button>
    </SheetFooter>
  </SheetContent>
</Sheet>
