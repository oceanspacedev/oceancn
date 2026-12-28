<script setup lang="ts">
import { Button } from "@oceancn/vue/button"
import { Checkbox } from "@oceancn/vue/checkbox"
import { Label } from "@oceancn/vue/label"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@oceancn/vue/sheet"
</script>

<template>
  <Sheet>
    <SheetTrigger as-child><Button variant="secondary">Buka filter</Button></SheetTrigger>
    <SheetContent>
      <SheetHeader>
        <SheetTitle>Filter</SheetTitle>
        <SheetDescription>Persempit daftar proyek.</SheetDescription>
      </SheetHeader>
      <div class="grid gap-3 px-6">
        <Label>
          <Checkbox :default-value="true" />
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
</template>
