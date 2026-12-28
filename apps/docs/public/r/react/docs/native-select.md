# Native Select (React)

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

```tsx
import { Label } from "@/components/ui/label"
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@/components/ui/native-select"

export default function NativeSelectDemo() {
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="zona">Zona waktu</Label>
      <NativeSelect id="zona" className="w-full" defaultValue="wib">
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
  )
}
```

### Tidak valid dan nonaktif

```tsx
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"

export default function Contoh() {
  return (
    <div className="grid w-full max-w-xs gap-3">
      <NativeSelect aria-label="Bank" aria-invalid="true" className="w-full">
        <NativeSelectOption value="">Pilih bank</NativeSelectOption>
        <NativeSelectOption value="bca">BCA</NativeSelectOption>
        <NativeSelectOption value="mandiri">Mandiri</NativeSelectOption>
      </NativeSelect>
      <NativeSelect aria-label="Mata uang" disabled className="w-full">
        <NativeSelectOption value="idr">Rupiah</NativeSelectOption>
      </NativeSelect>
    </div>
  )
}
```
