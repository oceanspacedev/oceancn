# Checkbox (Svelte)

Memilih beberapa opsi, atau menyetujui sesuatu.

Pasang: `npx -y oceancn@latest add checkbox`

```ts
import { Checkbox } from "@/components/ui/checkbox"
```

## Contoh

```svelte
<script lang="ts">
  import { Checkbox } from "@/components/ui/checkbox"
  import { Label } from "@/components/ui/label"
</script>

<div class="grid gap-3">
  <Label>
    <Checkbox checked />
    Kirim ringkasan mingguan
  </Label>
  <Label>
    <Checkbox indeterminate />
    Kirim ke sebagian anggota
  </Label>
  <Label>
    <Checkbox />
    Kirim pemberitahuan masuk
  </Label>
  <Label>
    <Checkbox aria-invalid="true" />
    Setujui syarat layanan
  </Label>
  <Label class="opacity-50">
    <Checkbox disabled />
    Dikunci oleh admin
  </Label>
</div>
```

### Dengan keterangan

```svelte
<script lang="ts">
  import { Checkbox } from "@/components/ui/checkbox"
  import { Field, FieldContent, FieldDescription, FieldLabel } from "@/components/ui/field"
</script>

<Field orientation="horizontal" class="w-full max-w-sm">
  <Checkbox id="syarat" checked />
  <FieldContent>
    <FieldLabel for="syarat">Setujui syarat layanan</FieldLabel>
    <FieldDescription>Anda bisa menutup akun kapan saja.</FieldDescription>
  </FieldContent>
</Field>
```

## Referensi

- Keadaan awal: `checked`
- Baca dan ubah dari kode: `bind:checked`

Properti lain diteruskan ke Bits UI: https://bits-ui.com/docs/components/checkbox
