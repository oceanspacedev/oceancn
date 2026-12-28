# Radio Group (Vue)

Memilih tepat satu dari beberapa opsi.

Pasang: `npx -y oceancn@latest add radio-group`

```ts
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
```

## Contoh

```vue
<script setup lang="ts">
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
</script>

<template>
  <RadioGroup default-value="bulanan">
    <Label>
      <RadioGroupItem value="bulanan" />
      Bulanan
    </Label>
    <Label>
      <RadioGroupItem value="tahunan" />
      Tahunan
    </Label>
    <Label class="opacity-50">
      <RadioGroupItem value="khusus" disabled />
      Kontrak khusus
    </Label>
  </RadioGroup>
</template>
```

### Dengan keterangan

```vue
<script setup lang="ts">
import { Field, FieldContent, FieldDescription, FieldLabel } from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
</script>

<template>
  <RadioGroup default-value="reguler" class="w-full max-w-sm">
    <Field orientation="horizontal">
      <RadioGroupItem value="reguler" id="reguler" />
      <FieldContent>
        <FieldLabel for="reguler">Reguler</FieldLabel>
        <FieldDescription>Tiba dalam 3 sampai 5 hari.</FieldDescription>
      </FieldContent>
    </Field>
    <Field orientation="horizontal">
      <RadioGroupItem value="kilat" id="kilat" />
      <FieldContent>
        <FieldLabel for="kilat">Kilat</FieldLabel>
        <FieldDescription>Tiba besok, tambah Rp 15.000.</FieldDescription>
      </FieldContent>
    </Field>
  </RadioGroup>
</template>
```

## Referensi

- Keadaan awal: `default-value`
- Baca dan ubah dari kode: `v-model`

Properti lain diteruskan ke Reka UI: https://reka-ui.com/docs/components/radio-group
