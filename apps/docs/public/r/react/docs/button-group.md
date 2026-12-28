# Button Group (React)

Menyatukan beberapa tombol yang saling terkait.

Pasang: `npx -y oceancn@latest add button-group`

```ts
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from "@/components/ui/button-group"
```

## Contoh

```tsx
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"

export default function ButtonGroupDemo() {
  return (
    <ButtonGroup>
      <Button variant="secondary">Hari</Button>
      <Button variant="secondary">Minggu</Button>
      <Button variant="secondary">Bulan</Button>
    </ButtonGroup>
  )
}
```

### Tombol dengan pilihan lain

```tsx
import { CaretDownIcon } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"

export default function Contoh() {
  return (
    <ButtonGroup>
      <Button>Terbitkan</Button>
      <Button size="icon" aria-label="Pilihan lain">
        <CaretDownIcon />
      </Button>
    </ButtonGroup>
  )
}
```

### Tegak

```tsx
import { MinusIcon, PlusIcon } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"

export default function Contoh() {
  return (
    <ButtonGroup orientation="vertical" aria-label="Perbesaran">
      <Button variant="secondary" size="icon" aria-label="Perbesar">
        <PlusIcon />
      </Button>
      <Button variant="secondary" size="icon" aria-label="Perkecil">
        <MinusIcon />
      </Button>
    </ButtonGroup>
  )
}
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| ButtonGroup | `orientation` | `"horizontal" \| "vertical"` | `horizontal` | Arah susunan |
