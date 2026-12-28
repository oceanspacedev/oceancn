# Button Group (Vue)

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

```vue
<script setup lang="ts">
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
</script>

<template>
  <ButtonGroup>
    <Button variant="secondary">Hari</Button>
    <Button variant="secondary">Minggu</Button>
    <Button variant="secondary">Bulan</Button>
  </ButtonGroup>
</template>
```

### Tombol dengan pilihan lain

```vue
<script setup lang="ts">
import { PhCaretDown } from "@phosphor-icons/vue"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
</script>

<template>
  <ButtonGroup>
    <Button>Terbitkan</Button>
    <Button size="icon" aria-label="Pilihan lain">
      <PhCaretDown />
    </Button>
  </ButtonGroup>
</template>
```

### Tegak

```vue
<script setup lang="ts">
import { PhMinus, PhPlus } from "@phosphor-icons/vue"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
</script>

<template>
  <ButtonGroup orientation="vertical" aria-label="Perbesaran">
    <Button variant="secondary" size="icon" aria-label="Perbesar">
      <PhPlus />
    </Button>
    <Button variant="secondary" size="icon" aria-label="Perkecil">
      <PhMinus />
    </Button>
  </ButtonGroup>
</template>
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| ButtonGroup | `orientation` | `"horizontal" \| "vertical"` | `horizontal` | Arah susunan |
