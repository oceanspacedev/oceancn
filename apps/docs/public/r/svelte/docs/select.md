# Select (Svelte)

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

```svelte
<script lang="ts">
  import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select"
</script>

<Select>
  <SelectTrigger class="w-full max-w-56" aria-label="Region">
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
```

### Pilihan awal

Yang disimpan adalah `value`, yang tampil adalah teksnya.

```svelte
<script lang="ts">
  import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select"
</script>

<Select value="bulanan">
  <SelectTrigger class="w-56" aria-label="Penagihan">
    <SelectValue placeholder="Pilih penagihan" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="bulanan">Setiap bulan</SelectItem>
    <SelectItem value="tahunan">Setiap tahun</SelectItem>
  </SelectContent>
</Select>
```

### Kecil

```svelte
<script lang="ts">
  import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select"
</script>

<Select>
  <SelectTrigger size="sm" class="w-40" aria-label="Jadwal">
    <SelectValue placeholder="Pilih jadwal" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="Harian">Harian</SelectItem>
    <SelectItem value="Mingguan">Mingguan</SelectItem>
    <SelectItem value="Bulanan">Bulanan</SelectItem>
  </SelectContent>
</Select>
```

### Pilihan nonaktif

```svelte
<script lang="ts">
  import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select"
</script>

<Select>
  <SelectTrigger class="w-56" aria-label="Paket">
    <SelectValue placeholder="Pilih paket" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="Gratis">Gratis</SelectItem>
    <SelectItem value="Tim">Tim</SelectItem>
    <SelectItem value="Khusus" disabled>Khusus</SelectItem>
  </SelectContent>
</Select>
```

### Tidak valid

```svelte
<script lang="ts">
  import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select"
</script>

<Select>
  <SelectTrigger aria-invalid="true" class="w-56" aria-label="Jadwal wajib">
    <SelectValue placeholder="Pilih jadwal" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="Harian">Harian</SelectItem>
    <SelectItem value="Mingguan">Mingguan</SelectItem>
    <SelectItem value="Bulanan">Bulanan</SelectItem>
  </SelectContent>
</Select>
```

## Referensi

- Keadaan awal: `value`
- Baca dan ubah dari kode: `bind:value`

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| SelectTrigger | `size` | `"sm" \| "default"` | `default` | Ukuran |

Properti lain diteruskan ke Bits UI: https://bits-ui.com/docs/components/select
