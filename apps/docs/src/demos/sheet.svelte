<script lang="ts">
  import { Button, buttonVariants } from "@oceanui/svelte/button"
  import { Checkbox } from "@oceanui/svelte/checkbox"
  import { Label } from "@oceanui/svelte/label"
  import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
  } from "@oceanui/svelte/sheet"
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
