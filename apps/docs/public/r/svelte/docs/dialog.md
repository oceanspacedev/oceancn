# Dialog (Svelte)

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

```svelte
<script lang="ts">
  import { Button, buttonVariants } from "@/components/ui/button"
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

<Dialog>
  <DialogTrigger class={buttonVariants({ variant: "secondary" })}>Ubah profil</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Ubah profil</DialogTitle>
      <DialogDescription>Nama ini terlihat oleh anggota tim Anda.</DialogDescription>
    </DialogHeader>
    <Field>
      <FieldLabel for="nama-profil">Nama</FieldLabel>
      <Input id="nama-profil" value="Rina Amalia" />
    </Field>
    <DialogFooter>
      <DialogClose class={buttonVariants({ variant: "secondary" })}>Batal</DialogClose>
      <Button>Simpan</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

### Tanpa tombol silang

Sediakan tombol lain untuk menutupnya.

```svelte
<script lang="ts">
  import { buttonVariants } from "@/components/ui/button"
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

<Dialog>
  <DialogTrigger class={buttonVariants({ variant: "secondary" })}>Lihat kode undangan</DialogTrigger>
  <DialogContent showCloseButton={false}>
    <DialogHeader>
      <DialogTitle>Kode undangan</DialogTitle>
      <DialogDescription>Berlaku sampai hari Jumat.</DialogDescription>
    </DialogHeader>
    <p class="text-2xl font-semibold tracking-widest">LAUT-204</p>
    <DialogFooter>
      <DialogClose class={buttonVariants()}>Selesai</DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

## Referensi

- Keadaan awal: `open`
- Baca dan ubah dari kode: `bind:open`

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| DialogContent | `showCloseButton` | `boolean` | `true` | Tampilkan tombol tutup |
| DialogFooter | `showCloseButton` | `boolean` | `false` | Tampilkan tombol tutup |

Properti lain diteruskan ke Bits UI: https://bits-ui.com/docs/components/dialog
