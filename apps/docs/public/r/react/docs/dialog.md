# Dialog (React)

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

```tsx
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

export default function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="secondary" />}>Ubah profil</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Ubah profil</DialogTitle>
          <DialogDescription>Nama ini terlihat oleh anggota tim Anda.</DialogDescription>
        </DialogHeader>
        <Field>
          <FieldLabel htmlFor="nama-profil">Nama</FieldLabel>
          <Input id="nama-profil" defaultValue="Rina Amalia" />
        </Field>
        <DialogFooter>
          <DialogClose render={<Button variant="secondary" />}>Batal</DialogClose>
          <Button>Simpan</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
```

### Tanpa tombol silang

Sediakan tombol lain untuk menutupnya.

```tsx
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

export default function Contoh() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="secondary" />}>Lihat kode undangan</DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Kode undangan</DialogTitle>
          <DialogDescription>Berlaku sampai hari Jumat.</DialogDescription>
        </DialogHeader>
        <p className="text-2xl font-semibold tracking-widest">LAUT-204</p>
        <DialogFooter>
          <DialogClose render={<Button />}>Selesai</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
```

## Referensi

- Keadaan awal: `defaultOpen`
- Baca dan ubah dari kode: `open, onOpenChange`

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| DialogContent | `showCloseButton` | `boolean` | `true` | Tampilkan tombol tutup |
| DialogFooter | `showCloseButton` | `boolean` | `false` | Tampilkan tombol tutup |

Properti lain diteruskan ke Base UI: https://base-ui.com/react/components/dialog
