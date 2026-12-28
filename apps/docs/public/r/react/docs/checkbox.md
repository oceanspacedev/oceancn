# Checkbox (React)

Memilih beberapa opsi, atau menyetujui sesuatu.

Pasang: `npx -y oceancn@latest add checkbox`

```ts
import { Checkbox } from "@/components/ui/checkbox"
```

## Contoh

```tsx
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

export default function CheckboxDemo() {
  return (
    <div className="grid gap-3">
      <Label>
        <Checkbox defaultChecked />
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
      <Label className="opacity-50">
        <Checkbox disabled />
        Dikunci oleh admin
      </Label>
    </div>
  )
}
```

### Dengan keterangan

```tsx
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldContent, FieldDescription, FieldLabel } from "@/components/ui/field"

export default function Contoh() {
  return (
    <Field orientation="horizontal" className="w-full max-w-sm">
      <Checkbox id="syarat" defaultChecked />
      <FieldContent>
        <FieldLabel htmlFor="syarat">Setujui syarat layanan</FieldLabel>
        <FieldDescription>Anda bisa menutup akun kapan saja.</FieldDescription>
      </FieldContent>
    </Field>
  )
}
```

## Referensi

- Keadaan awal: `defaultChecked`
- Baca dan ubah dari kode: `checked, onCheckedChange`

Properti lain diteruskan ke Base UI: https://base-ui.com/react/components/checkbox
