# Sheet (Svelte)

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

```svelte
<script lang="ts">
  import { Button, buttonVariants } from "@/components/ui/button"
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
```

### Dari tepi lain

```svelte
<script lang="ts">
  import { buttonVariants } from "@/components/ui/button"
  import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
  } from "@/components/ui/sheet"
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
```

## Referensi

- Keadaan awal: `open`
- Baca dan ubah dari kode: `bind:open`

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| SheetContent | `side` | `"top" \| "right" \| "bottom" \| "left"` | `right` | Muncul di sisi mana |
| SheetContent | `showCloseButton` | `boolean` | `true` | Tampilkan tombol tutup |

Properti lain diteruskan ke Bits UI: https://bits-ui.com/docs/components/dialog
