# Radio Group (React)

Memilih tepat satu dari beberapa opsi.

Pasang: `npx -y oceancn@latest add radio-group`

```ts
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
```

## Contoh

```tsx
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="bulanan">
      <Label>
        <RadioGroupItem value="bulanan" />
        Bulanan
      </Label>
      <Label>
        <RadioGroupItem value="tahunan" />
        Tahunan
      </Label>
      <Label className="opacity-50">
        <RadioGroupItem value="khusus" disabled />
        Kontrak khusus
      </Label>
    </RadioGroup>
  )
}
```

### Dengan keterangan

```tsx
import { Field, FieldContent, FieldDescription, FieldLabel } from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function Contoh() {
  return (
    <RadioGroup defaultValue="reguler" className="w-full max-w-sm">
      <Field orientation="horizontal">
        <RadioGroupItem value="reguler" id="reguler" />
        <FieldContent>
          <FieldLabel htmlFor="reguler">Reguler</FieldLabel>
          <FieldDescription>Tiba dalam 3 sampai 5 hari.</FieldDescription>
        </FieldContent>
      </Field>
      <Field orientation="horizontal">
        <RadioGroupItem value="kilat" id="kilat" />
        <FieldContent>
          <FieldLabel htmlFor="kilat">Kilat</FieldLabel>
          <FieldDescription>Tiba besok, tambah Rp 15.000.</FieldDescription>
        </FieldContent>
      </Field>
    </RadioGroup>
  )
}
```

## Referensi

- Keadaan awal: `defaultValue`
- Baca dan ubah dari kode: `value, onValueChange`

Properti lain diteruskan ke Base UI: https://base-ui.com/react/components/radio
