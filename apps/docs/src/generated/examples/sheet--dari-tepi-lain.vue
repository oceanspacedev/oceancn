<script setup lang="ts">
import { Button } from "@oceanui/vue/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@oceanui/vue/sheet"
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <Sheet>
      <SheetTrigger as-child><Button variant="secondary">Dari kiri</Button></SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Dari kiri</SheetTitle>
          <SheetDescription>Panel ini masuk dari tepi yang Anda pilih.</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
    <Sheet>
      <SheetTrigger as-child><Button variant="secondary">Dari bawah</Button></SheetTrigger>
      <SheetContent side="bottom">
        <SheetHeader>
          <SheetTitle>Dari bawah</SheetTitle>
          <SheetDescription>Panel ini masuk dari tepi yang Anda pilih.</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  </div>
</template>
