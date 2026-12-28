# Alert Dialog (Svelte)

Konfirmasi sebelum tindakan yang tidak bisa dibatalkan.

Pasang: `npx -y oceancn@latest add alert-dialog`

```ts
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
```

## Contoh

```svelte
<script lang="ts">
  import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
  } from "@/components/ui/alert-dialog"
  import { buttonVariants } from "@/components/ui/button"
</script>

<AlertDialog>
  <AlertDialogTrigger class={buttonVariants({ variant: "destructive" })}>Hapus proyek</AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Hapus proyek ini?</AlertDialogTitle>
      <AlertDialogDescription>Semua data di dalamnya ikut terhapus dan tidak bisa dikembalikan.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Batal</AlertDialogCancel>
      <AlertDialogAction variant="destructive">Hapus proyek</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
```

### Kecil

```svelte
<script lang="ts">
  import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
  } from "@/components/ui/alert-dialog"
  import { buttonVariants } from "@/components/ui/button"
</script>

<AlertDialog>
  <AlertDialogTrigger class={buttonVariants({ variant: "secondary" })}>Keluar</AlertDialogTrigger>
  <AlertDialogContent size="sm">
    <AlertDialogHeader>
      <AlertDialogTitle>Keluar dari akun?</AlertDialogTitle>
      <AlertDialogDescription>Draf yang belum disimpan akan hilang.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Batal</AlertDialogCancel>
      <AlertDialogAction>Keluar</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
```

## Referensi

- Keadaan awal: `open`
- Baca dan ubah dari kode: `bind:open`

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| AlertDialogContent | `size` | `"default" \| "sm"` | `default` | Ukuran |

Properti lain diteruskan ke Bits UI: https://bits-ui.com/docs/components/alert-dialog
