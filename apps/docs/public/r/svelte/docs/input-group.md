# Input Group (Svelte)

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

```svelte
<script lang="ts">
  import MagnifyingGlassIcon from "phosphor-svelte/lib/MagnifyingGlassIcon"
  import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
    InputGroupText,
  } from "@/components/ui/input-group"
</script>

<div class="grid w-full max-w-sm gap-3">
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
```

### Dengan tombol

```svelte
<script lang="ts">
  import CopyIcon from "phosphor-svelte/lib/CopyIcon"
  import {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupInput,
  } from "@/components/ui/input-group"
</script>

<InputGroup class="max-w-sm">
  <InputGroupInput aria-label="Tautan undangan" readonly value="contoh.com/u/8f2k" />
  <InputGroupAddon align="inline-end">
    <InputGroupButton size="icon-xs" aria-label="Salin tautan">
      <CopyIcon />
    </InputGroupButton>
  </InputGroupAddon>
</InputGroup>
```

### Awalan dan akhiran

```svelte
<script lang="ts">
  import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
    InputGroupText,
  } from "@/components/ui/input-group"
</script>

<InputGroup class="max-w-sm">
  <InputGroupAddon>
    <InputGroupText>Rp</InputGroupText>
  </InputGroupAddon>
  <InputGroupInput aria-label="Harga" placeholder="0" />
  <InputGroupAddon align="inline-end">
    <InputGroupText>per bulan</InputGroupText>
  </InputGroupAddon>
</InputGroup>
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| InputGroupAddon | `align` | `"inline-start" \| "inline-end" \| "block-start" \| "block-end"` | `inline-start` | Rata ke sisi mana |
| InputGroupButton | `size` | `"xs" \| "sm" \| "icon-xs" \| "icon-sm"` | `xs` | Ukuran |
