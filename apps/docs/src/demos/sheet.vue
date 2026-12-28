<script setup lang="ts">
import { Button } from "@oceanui/vue/button"
import { Checkbox } from "@oceanui/vue/checkbox"
import { Label } from "@oceanui/vue/label"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@oceanui/vue/sheet"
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
