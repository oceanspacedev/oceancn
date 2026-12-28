# Sheet (Vue)

Panel yang masuk dari tepi layar.

Pasang: `npx -y oceancn@latest add sheet`

```ts
import {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
```

## Contoh

```vue
<script setup lang="ts">
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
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
```

### Dari tepi lain

```vue
<script setup lang="ts">
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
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
```

## Referensi

- Keadaan awal: `default-open`
- Baca dan ubah dari kode: `v-model:open`

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| SheetContent | `side` | `"top" \| "right" \| "bottom" \| "left"` | `right` | Muncul di sisi mana |
| SheetContent | `showCloseButton` | `boolean` | `true` | Tampilkan tombol tutup |

Properti lain diteruskan ke Reka UI: https://reka-ui.com/docs/components/dialog
