# Switch (Svelte)

Menyalakan pengaturan yang langsung berlaku.

Pasang: `npx -y oceancn@latest add switch`

```ts
import { Switch } from "@/components/ui/switch"
```

## Contoh

```svelte
<script lang="ts">
  import { Label } from "@/components/ui/label"
  import { Switch } from "@/components/ui/switch"
</script>

<div class="grid gap-3">
  <Label>
    <Switch checked />
    Mode pemeliharaan
  </Label>
  <Label>
    <Switch />
    Cadangan otomatis
  </Label>
  <Label>
    <Switch size="sm" checked />
    Ukuran kecil
  </Label>
</div>
```

### Ukuran

```svelte
<script lang="ts">
  import { Switch } from "@/components/ui/switch"
</script>

<div class="flex items-center gap-4">
  <Switch size="sm" checked aria-label="Kecil" />
  <Switch checked aria-label="Standar" />
</div>
```

### Nonaktif

```svelte
<script lang="ts">
  import { Switch } from "@/components/ui/switch"
</script>

<div class="flex items-center gap-4">
  <Switch disabled aria-label="Mati dan dikunci" />
  <Switch disabled checked aria-label="Menyala dan dikunci" />
</div>
```

## Referensi

- Keadaan awal: `checked`
- Baca dan ubah dari kode: `bind:checked`

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| Switch | `size` | `"sm" \| "default"` | `default` | Ukuran |

Properti lain diteruskan ke Bits UI: https://bits-ui.com/docs/components/switch
