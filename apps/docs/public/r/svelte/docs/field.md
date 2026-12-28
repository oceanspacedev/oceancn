# Field (Svelte)

Menyatukan label, input, petunjuk dan pesan kesalahan.

Pasang: `npx -y oceancn@latest add field`

```ts
import {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldContent,
  FieldTitle,
} from "@/components/ui/field"
```

## Contoh

```svelte
<script lang="ts">
  import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
  import { Input } from "@/components/ui/input"
</script>

<FieldGroup class="w-full max-w-sm">
  <Field>
    <FieldLabel for="surel">Email</FieldLabel>
    <Input id="surel" type="email" placeholder="nama@contoh.com" />
    <FieldDescription>Dipakai untuk masuk dan menerima tagihan.</FieldDescription>
  </Field>
  <Field data-invalid="true">
    <FieldLabel for="sandi">Kata sandi</FieldLabel>
    <Input id="sandi" type="password" aria-invalid="true" value="12345" />
    <FieldError>Gunakan minimal 12 karakter.</FieldError>
  </Field>
</FieldGroup>
```

### Dengan petunjuk

```svelte
<script lang="ts">
  import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
  import { Input } from "@/components/ui/input"
</script>

<Field class="w-full max-w-sm">
  <FieldLabel for="nama-toko">Nama toko</FieldLabel>
  <Input id="nama-toko" placeholder="Toko Laut" />
  <FieldDescription>Terlihat di faktur pelanggan.</FieldDescription>
</Field>
```

### Dengan kesalahan

Tulis cara memperbaikinya, bukan hanya apa yang salah.

```svelte
<script lang="ts">
  import { Field, FieldError, FieldLabel } from "@/components/ui/field"
  import { Input } from "@/components/ui/input"
</script>

<Field data-invalid="true" class="w-full max-w-sm">
  <FieldLabel for="telepon">Nomor telepon</FieldLabel>
  <Input id="telepon" aria-invalid="true" value="0812" />
  <FieldError>Tulis 10 sampai 13 angka.</FieldError>
</Field>
```

### Mendatar

Untuk switch dan checkbox: teks di kiri, kontrol di kanan.

```svelte
<script lang="ts">
  import { Field, FieldContent, FieldDescription, FieldLabel } from "@/components/ui/field"
  import { Switch } from "@/components/ui/switch"
</script>

<Field orientation="horizontal" class="w-full max-w-sm">
  <FieldContent>
    <FieldLabel for="laporan">Laporan mingguan</FieldLabel>
    <FieldDescription>Dikirim setiap Senin pagi.</FieldDescription>
  </FieldContent>
  <Switch id="laporan" checked />
</Field>
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| FieldLegend | `variant` | `"legend" \| "label"` | `legend` | Gaya tampilan |
| Field | `orientation` | `"vertical" \| "horizontal" \| "responsive"` | `vertical` | Arah susunan |
