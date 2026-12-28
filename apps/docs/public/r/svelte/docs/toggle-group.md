# Toggle Group (Svelte)

Sekelompok tombol yang bisa dinyalakan dan dimatikan.

Pasang: `npx -y oceancn@latest add toggle-group`

```ts
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
```

## Contoh

```svelte
<script lang="ts">
  import TextBIcon from "phosphor-svelte/lib/TextBIcon"
  import TextItalicIcon from "phosphor-svelte/lib/TextItalicIcon"
  import TextUnderlineIcon from "phosphor-svelte/lib/TextUnderlineIcon"
  import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
</script>

<ToggleGroup variant="outline" type="multiple" value={["tebal"]}>
  <ToggleGroupItem value="tebal" aria-label="Tebal">
    <TextBIcon />
  </ToggleGroupItem>
  <ToggleGroupItem value="miring" aria-label="Miring">
    <TextItalicIcon />
  </ToggleGroupItem>
  <ToggleGroupItem value="garis-bawah" aria-label="Garis bawah">
    <TextUnderlineIcon />
  </ToggleGroupItem>
</ToggleGroup>
```

### Pilih satu

Tanpa `multiple`, hanya satu yang bisa menyala.

```svelte
<script lang="ts">
  import TextAlignCenterIcon from "phosphor-svelte/lib/TextAlignCenterIcon"
  import TextAlignLeftIcon from "phosphor-svelte/lib/TextAlignLeftIcon"
  import TextAlignRightIcon from "phosphor-svelte/lib/TextAlignRightIcon"
  import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
</script>

<ToggleGroup variant="outline" value="kiri">
  <ToggleGroupItem value="kiri" aria-label="Rata kiri">
    <TextAlignLeftIcon />
  </ToggleGroupItem>
  <ToggleGroupItem value="tengah" aria-label="Rata tengah">
    <TextAlignCenterIcon />
  </ToggleGroupItem>
  <ToggleGroupItem value="kanan" aria-label="Rata kanan">
    <TextAlignRightIcon />
  </ToggleGroupItem>
</ToggleGroup>
```

## Referensi

- Keadaan awal: `value`
- Baca dan ubah dari kode: `bind:value`

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| ToggleGroup | `spacing` | `number` | `2` | Jarak antar tombol |

Properti lain diteruskan ke Bits UI: https://bits-ui.com/docs/components/toggle-group
