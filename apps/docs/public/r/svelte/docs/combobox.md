# Combobox (Svelte)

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

```svelte
<script lang="ts">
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
  let city = $state("")
  let branches = $state(["Jakarta", "Medan"])
</script>

<div class="grid w-full max-w-xs gap-5">
  <div class="grid gap-2">
    <Label for="kota">Kota pengiriman</Label>
    <Combobox bind:value={city}>
      <ComboboxInput id="kota" placeholder="Cari kota" />
      <ComboboxContent>
        <ComboboxEmpty>Kota tidak ditemukan.</ComboboxEmpty>
        <ComboboxList>
          {#each cities as name (name)}
            <ComboboxItem value={name} label={name} />
          {/each}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  </div>
  <div class="grid gap-2">
    <Label for="cabang">Cabang</Label>
    <Combobox type="multiple" bind:value={branches}>
      <ComboboxChips>
        {#each branches as name (name)}
          <ComboboxChip value={name}>{name}</ComboboxChip>
        {/each}
        <ComboboxChipsInput id="cabang" placeholder="Tambah cabang" />
      </ComboboxChips>
      <ComboboxContent>
        <ComboboxEmpty>Kota tidak ditemukan.</ComboboxEmpty>
        <ComboboxList>
          {#each cities as name (name)}
            <ComboboxItem value={name} label={name} />
          {/each}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  </div>
</div>
```

## Referensi

- Keadaan awal: `value`
- Baca dan ubah dari kode: `bind:value`

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| ComboboxInput | `showTrigger` | `boolean` | `true` | Tampilkan tombol pembuka daftar |
| ComboboxInput | `showClear` | `boolean` | `false` | Tampilkan tombol kosongkan |
| ComboboxChip | `showRemove` | `boolean` | `true` | Tampilkan tombol hapus |

Properti lain diteruskan ke Bits UI: https://bits-ui.com/docs/components/combobox
