# Button Group (Svelte)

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

```svelte
<script lang="ts">
  import { Button } from "@/components/ui/button"
  import { ButtonGroup } from "@/components/ui/button-group"
</script>

<ButtonGroup>
  <Button variant="secondary">Hari</Button>
  <Button variant="secondary">Minggu</Button>
  <Button variant="secondary">Bulan</Button>
</ButtonGroup>
```

### Tombol dengan pilihan lain

```svelte
<script lang="ts">
  import CaretDownIcon from "phosphor-svelte/lib/CaretDownIcon"
  import { Button } from "@/components/ui/button"
  import { ButtonGroup } from "@/components/ui/button-group"
</script>

<ButtonGroup>
  <Button>Terbitkan</Button>
  <Button size="icon" aria-label="Pilihan lain">
    <CaretDownIcon />
  </Button>
</ButtonGroup>
```

### Tegak

```svelte
<script lang="ts">
  import MinusIcon from "phosphor-svelte/lib/MinusIcon"
  import PlusIcon from "phosphor-svelte/lib/PlusIcon"
  import { Button } from "@/components/ui/button"
  import { ButtonGroup } from "@/components/ui/button-group"
</script>

<ButtonGroup orientation="vertical" aria-label="Perbesaran">
  <Button variant="secondary" size="icon" aria-label="Perbesar">
    <PlusIcon />
  </Button>
  <Button variant="secondary" size="icon" aria-label="Perkecil">
    <MinusIcon />
  </Button>
</ButtonGroup>
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| ButtonGroup | `orientation` | `"horizontal" \| "vertical"` | `horizontal` | Arah susunan |
