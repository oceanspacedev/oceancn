# Combobox (Vue)

Memilih dari daftar panjang sambil mengetik.

Pasang: `npx -y oceancn@latest add combobox`

```ts
import {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxGroup,
  ComboboxLabel,
  ComboboxEmpty,
  ComboboxSeparator,
  ComboboxChips,
  ComboboxChip,
  ComboboxChipsInput,
  ComboboxTrigger,
} from "@/components/ui/combobox"
```

## Contoh

```vue
<script setup lang="ts">
import { ref } from "vue"
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"
import { Label } from "@/components/ui/label"

const cities = ["Bandung", "Denpasar", "Jakarta", "Makassar", "Medan", "Surabaya", "Yogyakarta"]
const city = ref<string>()
const branches = ref(["Jakarta", "Medan"])
</script>

<template>
  <div class="grid w-full max-w-xs gap-5">
    <div class="grid gap-2">
      <Label for="kota">Kota pengiriman</Label>
      <Combobox v-model="city">
        <ComboboxInput id="kota" placeholder="Cari kota" />
        <ComboboxContent>
          <ComboboxEmpty>Kota tidak ditemukan.</ComboboxEmpty>
          <ComboboxList>
            <ComboboxItem v-for="name in cities" :key="name" :value="name">{{ name }}</ComboboxItem>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
    <div class="grid gap-2">
      <Label for="cabang">Cabang</Label>
      <Combobox v-model="branches" multiple>
        <ComboboxChips>
          <ComboboxChip v-for="name in branches" :key="name" :value="name">{{ name }}</ComboboxChip>
          <ComboboxChipsInput id="cabang" placeholder="Tambah cabang" />
        </ComboboxChips>
        <ComboboxContent>
          <ComboboxEmpty>Kota tidak ditemukan.</ComboboxEmpty>
          <ComboboxList>
            <ComboboxItem v-for="name in cities" :key="name" :value="name">{{ name }}</ComboboxItem>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  </div>
</template>
```

## Referensi

- Keadaan awal: `default-value`
- Baca dan ubah dari kode: `v-model`

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| ComboboxInput | `showTrigger` | `boolean` | `true` | Tampilkan tombol pembuka daftar |
| ComboboxInput | `showClear` | `boolean` | `false` | Tampilkan tombol kosongkan |
| ComboboxChip | `showRemove` | `boolean` | `true` | Tampilkan tombol hapus |

Properti lain diteruskan ke Reka UI: https://reka-ui.com/docs/components/combobox
