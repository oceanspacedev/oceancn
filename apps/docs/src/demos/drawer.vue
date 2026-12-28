<script setup lang="ts">
import { Button } from "@oceanui/vue/button"
import { Checkbox } from "@oceanui/vue/checkbox"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@oceanui/vue/drawer"
import { Label } from "@oceanui/vue/label"
</script>

<template>
  <Drawer>
    <DrawerTrigger as-child>
      <Button variant="secondary">Buka filter</Button>
    </DrawerTrigger>
    <DrawerContent>
      <div class="mx-auto w-full max-w-sm">
        <DrawerHeader>
          <DrawerTitle>Filter transaksi</DrawerTitle>
          <DrawerDescription>Tampilkan hanya transaksi yang Anda butuhkan.</DrawerDescription>
        </DrawerHeader>
        <div class="grid gap-3 p-4">
          <Label>
            <Checkbox :default-value="true" />
            Pemasukan
          </Label>
          <Label>
            <Checkbox :default-value="true" />
            Pengeluaran
          </Label>
          <Label>
            <Checkbox />
            Transfer antar rekening
          </Label>
        </div>
        <DrawerFooter>
          <DrawerClose as-child>
            <Button variant="default">Terapkan</Button>
          </DrawerClose>
          <DrawerClose as-child>
            <Button variant="ghost">Batal</Button>
          </DrawerClose>
        </DrawerFooter>
      </div>
    </DrawerContent>
  </Drawer>
</template>
