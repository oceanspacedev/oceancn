# Select (React)

Memilih satu nilai dari sebuah daftar.

Pasang: `npx -y oceancn@latest add select`

```ts
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
```

## Contoh

```tsx
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function SelectDemo() {
  return (
    <Select>
      <SelectTrigger className="w-full max-w-56" aria-label="Region">
        <SelectValue placeholder="Pilih region" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Asia Tenggara</SelectLabel>
          <SelectItem value="Jakarta">Jakarta</SelectItem>
          <SelectItem value="Singapura">Singapura</SelectItem>
          <SelectItem value="Kuala Lumpur">Kuala Lumpur</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
```

### Pilihan awal

Yang disimpan adalah `value`, yang tampil adalah teksnya.

```tsx
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function Contoh() {
  return (
    <Select defaultValue="bulanan">
      <SelectTrigger className="w-56" aria-label="Penagihan">
        <SelectValue placeholder="Pilih penagihan" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="bulanan">Setiap bulan</SelectItem>
        <SelectItem value="tahunan">Setiap tahun</SelectItem>
      </SelectContent>
    </Select>
  )
}
```

### Kecil

```tsx
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function Contoh() {
  return (
    <Select>
      <SelectTrigger size="sm" className="w-40" aria-label="Jadwal">
        <SelectValue placeholder="Pilih jadwal" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="Harian">Harian</SelectItem>
        <SelectItem value="Mingguan">Mingguan</SelectItem>
        <SelectItem value="Bulanan">Bulanan</SelectItem>
      </SelectContent>
    </Select>
  )
}
```

### Pilihan nonaktif

```tsx
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function Contoh() {
  return (
    <Select>
      <SelectTrigger className="w-56" aria-label="Paket">
        <SelectValue placeholder="Pilih paket" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="Gratis">Gratis</SelectItem>
        <SelectItem value="Tim">Tim</SelectItem>
        <SelectItem value="Khusus" disabled>Khusus</SelectItem>
      </SelectContent>
    </Select>
  )
}
```

### Tidak valid

```tsx
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function Contoh() {
  return (
    <Select>
      <SelectTrigger aria-invalid="true" className="w-56" aria-label="Jadwal wajib">
        <SelectValue placeholder="Pilih jadwal" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="Harian">Harian</SelectItem>
        <SelectItem value="Mingguan">Mingguan</SelectItem>
        <SelectItem value="Bulanan">Bulanan</SelectItem>
      </SelectContent>
    </Select>
  )
}
```

## Referensi

- Keadaan awal: `defaultValue`
- Baca dan ubah dari kode: `value, onValueChange`

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| SelectTrigger | `size` | `"sm" \| "default"` | `default` | Ukuran |

Properti lain diteruskan ke Base UI: https://base-ui.com/react/components/select
