# Native Select (Vue)

Select bawaan browser, cocok untuk ponsel.

Pasang: `npx -y oceancn@latest add native-select`

```ts
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@/components/ui/native-select"
```

## Contoh

```vue
<script setup lang="ts">
import { Label } from "@/components/ui/label"
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from "@/components/ui/native-select"
</script>

<template>
  <div class="grid w-full max-w-xs gap-2">
    <Label for="zona">Zona waktu</Label>
    <NativeSelect id="zona" class="w-full" default-value="wib">
      <NativeSelectOptGroup label="Indonesia">
        <NativeSelectOption value="wib">WIB, Jakarta</NativeSelectOption>
        <NativeSelectOption value="wita">WITA, Makassar</NativeSelectOption>
        <NativeSelectOption value="wit">WIT, Jayapura</NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label="Lainnya">
        <NativeSelectOption value="sgt">Singapura</NativeSelectOption>
      </NativeSelectOptGroup>
    </NativeSelect>
  </div>
</template>
```

### Tidak valid dan nonaktif

```vue
<script setup lang="ts">
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
</script>

<template>
  <div class="grid w-full max-w-xs gap-3">
    <NativeSelect aria-label="Bank" aria-invalid="true" class="w-full">
      <NativeSelectOption value="">Pilih bank</NativeSelectOption>
      <NativeSelectOption value="bca">BCA</NativeSelectOption>
      <NativeSelectOption value="mandiri">Mandiri</NativeSelectOption>
    </NativeSelect>
    <NativeSelect aria-label="Mata uang" disabled class="w-full">
      <NativeSelectOption value="idr">Rupiah</NativeSelectOption>
    </NativeSelect>
  </div>
</template>
```
