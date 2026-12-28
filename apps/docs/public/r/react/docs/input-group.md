# Input Group (React)

Input dengan ikon, teks atau tombol di dalamnya.

Pasang: `npx -y oceancn@latest add input-group`

```ts
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupInput,
  InputGroupTextarea,
} from "@/components/ui/input-group"
```

## Contoh

```tsx
import { MagnifyingGlassIcon } from "@phosphor-icons/react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group"

export default function InputGroupDemo() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <InputGroup>
        <InputGroupAddon>
          <MagnifyingGlassIcon />
        </InputGroupAddon>
        <InputGroupInput aria-label="Cari proyek" placeholder="Cari proyek" />
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="Subdomain" placeholder="nama-tim" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>.contoh.com</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}
```

### Dengan tombol

```tsx
import { CopyIcon } from "@phosphor-icons/react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"

export default function Contoh() {
  return (
    <InputGroup className="max-w-sm">
      <InputGroupInput aria-label="Tautan undangan" readOnly defaultValue="contoh.com/u/8f2k" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton size="icon-xs" aria-label="Salin tautan">
          <CopyIcon />
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  )
}
```

### Awalan dan akhiran

```tsx
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group"

export default function Contoh() {
  return (
    <InputGroup className="max-w-sm">
      <InputGroupAddon>
        <InputGroupText>Rp</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput aria-label="Harga" placeholder="0" />
      <InputGroupAddon align="inline-end">
        <InputGroupText>per bulan</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  )
}
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| InputGroupAddon | `align` | `"inline-start" \| "inline-end" \| "block-start" \| "block-end"` | `inline-start` | Rata ke sisi mana |
| InputGroupButton | `size` | `"xs" \| "sm" \| "icon-xs" \| "icon-sm"` | `xs` | Ukuran |
