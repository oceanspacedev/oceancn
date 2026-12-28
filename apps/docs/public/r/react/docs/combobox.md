# Combobox (React)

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

```tsx
import { Fragment } from "react"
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
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/ui/combobox"
import { Label } from "@/components/ui/label"

const cities = ["Bandung", "Denpasar", "Jakarta", "Makassar", "Medan", "Surabaya", "Yogyakarta"]

export default function ComboboxDemo() {
  const anchor = useComboboxAnchor()

  return (
    <div className="grid w-full max-w-xs gap-5">
      <div className="grid gap-2">
        <Label htmlFor="kota">Kota pengiriman</Label>
        <Combobox items={cities}>
          <ComboboxInput id="kota" placeholder="Cari kota" />
          <ComboboxContent>
            <ComboboxEmpty>Kota tidak ditemukan.</ComboboxEmpty>
            <ComboboxList>
              {(city: string) => (
                <ComboboxItem key={city} value={city}>
                  {city}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="cabang">Cabang</Label>
        <Combobox multiple items={cities} defaultValue={["Jakarta", "Medan"]}>
          <ComboboxChips ref={anchor}>
            <ComboboxValue>
              {(values: string[]) => (
                <Fragment>
                  {values.map((value) => (
                    <ComboboxChip key={value}>{value}</ComboboxChip>
                  ))}
                  <ComboboxChipsInput id="cabang" placeholder="Tambah cabang" />
                </Fragment>
              )}
            </ComboboxValue>
          </ComboboxChips>
          <ComboboxContent anchor={anchor}>
            <ComboboxEmpty>Kota tidak ditemukan.</ComboboxEmpty>
            <ComboboxList>
              {(city: string) => (
                <ComboboxItem key={city} value={city}>
                  {city}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>
    </div>
  )
}
```

## Referensi

- Keadaan awal: `defaultValue`
- Baca dan ubah dari kode: `value, onValueChange`

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| ComboboxInput | `showTrigger` | `boolean` | `true` | Tampilkan tombol pembuka daftar |
| ComboboxInput | `showClear` | `boolean` | `false` | Tampilkan tombol kosongkan |
| ComboboxChip | `showRemove` | `boolean` | `true` | Tampilkan tombol hapus |

Properti lain diteruskan ke Base UI: https://base-ui.com/react/components/combobox
