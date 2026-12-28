# Dialog (Vue)

Tugas singkat di atas halaman.

Pasang: `npx -y oceancn@latest add dialog`

```ts
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
```

## Contoh

```vue
<script setup lang="ts">
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
</script>

<template>
  <Dialog>
    <DialogTrigger as-child><Button variant="secondary">Ubah profil</Button></DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Ubah profil</DialogTitle>
        <DialogDescription>Nama ini terlihat oleh anggota tim Anda.</DialogDescription>
      </DialogHeader>
      <Field>
        <FieldLabel for="nama-profil">Nama</FieldLabel>
        <Input id="nama-profil" default-value="Rina Amalia" />
      </Field>
      <DialogFooter>
        <DialogClose as-child><Button variant="secondary">Batal</Button></DialogClose>
        <Button>Simpan</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
```

### Tanpa tombol silang

Sediakan tombol lain untuk menutupnya.

```vue
<script setup lang="ts">
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
</script>

<template>
  <Dialog>
    <DialogTrigger as-child><Button variant="secondary">Lihat kode undangan</Button></DialogTrigger>
    <DialogContent :show-close-button="false">
      <DialogHeader>
        <DialogTitle>Kode undangan</DialogTitle>
        <DialogDescription>Berlaku sampai hari Jumat.</DialogDescription>
      </DialogHeader>
      <p class="text-2xl font-semibold tracking-widest">LAUT-204</p>
      <DialogFooter>
        <DialogClose as-child><Button>Selesai</Button></DialogClose>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
```

## Referensi

- Keadaan awal: `default-open`
- Baca dan ubah dari kode: `v-model:open`

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| DialogContent | `showCloseButton` | `boolean` | `true` | Tampilkan tombol tutup |
| DialogFooter | `showCloseButton` | `boolean` | `false` | Tampilkan tombol tutup |

Properti lain diteruskan ke Reka UI: https://reka-ui.com/docs/components/dialog
