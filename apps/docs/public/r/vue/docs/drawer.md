# Drawer (Vue)

Panel yang bisa ditarik, terutama untuk ponsel.

Pasang: `npx -y oceancn@latest add drawer`

```ts
import {
  Drawer,
  DrawerOverlay,
  DrawerTrigger,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
} from "@/components/ui/drawer"
```

## Contoh

```vue
<script setup lang="ts">
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { Label } from "@/components/ui/label"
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
```

## Referensi

- Keadaan awal: `default-open`
- Baca dan ubah dari kode: `v-model:open`
