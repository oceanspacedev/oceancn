# Checkbox (Vue)

Memilih beberapa opsi, atau menyetujui sesuatu.

Pasang: `npx -y oceancn@latest add checkbox`

```ts
import { Checkbox } from "@/components/ui/checkbox"
```

## Contoh

```vue
<script setup lang="ts">
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
</script>

<template>
  <div class="grid gap-3">
    <Label>
      <Checkbox :default-value="true" />
      Kirim ringkasan mingguan
    </Label>
    <Label>
      <Checkbox default-value="indeterminate" />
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
</template>
```

### Dengan keterangan

```vue
<script setup lang="ts">
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldContent, FieldDescription, FieldLabel } from "@/components/ui/field"
</script>

<template>
  <Field orientation="horizontal" class="w-full max-w-sm">
    <Checkbox id="syarat" :default-value="true" />
    <FieldContent>
      <FieldLabel for="syarat">Setujui syarat layanan</FieldLabel>
      <FieldDescription>Anda bisa menutup akun kapan saja.</FieldDescription>
    </FieldContent>
  </Field>
</template>
```

## Referensi

- Keadaan awal: `default-value`
- Baca dan ubah dari kode: `v-model`

Properti lain diteruskan ke Reka UI: https://reka-ui.com/docs/components/checkbox
