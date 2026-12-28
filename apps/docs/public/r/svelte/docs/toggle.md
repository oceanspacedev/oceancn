# Toggle (Svelte)

Tombol yang bisa dinyalakan dan dimatikan.

Pasang: `npx -y oceancn@latest add toggle`

```ts
import { Toggle } from "@/components/ui/toggle"
```

## Contoh

```svelte
<script lang="ts">
  import PushPinIcon from "phosphor-svelte/lib/PushPinIcon"
  import TextBIcon from "phosphor-svelte/lib/TextBIcon"
  import TextItalicIcon from "phosphor-svelte/lib/TextItalicIcon"
  import { Toggle } from "@/components/ui/toggle"
</script>

<div class="flex flex-wrap items-center gap-2">
  <Toggle aria-label="Tebal" pressed>
    <TextBIcon />
  </Toggle>
  <Toggle aria-label="Miring">
    <TextItalicIcon />
  </Toggle>
  <Toggle variant="outline">
    <PushPinIcon />
    Sematkan
  </Toggle>
  <Toggle disabled>Nonaktif</Toggle>
</div>
```

### Garis tepi

```svelte
<script lang="ts">
  import PushPinIcon from "phosphor-svelte/lib/PushPinIcon"
  import StarIcon from "phosphor-svelte/lib/StarIcon"
  import { Toggle } from "@/components/ui/toggle"
</script>

<div class="flex flex-wrap items-center gap-2">
  <Toggle variant="outline" pressed>
    <PushPinIcon />
    Sematkan
  </Toggle>
  <Toggle variant="outline">
    <StarIcon />
    Favorit
  </Toggle>
</div>
```

### Ukuran

```svelte
<script lang="ts">
  import { Toggle } from "@/components/ui/toggle"
</script>

<div class="flex flex-wrap items-center gap-2">
  <Toggle size="sm" variant="outline">Kecil</Toggle>
  <Toggle variant="outline">Standar</Toggle>
  <Toggle size="lg" variant="outline">Besar</Toggle>
</div>
```

## Referensi

- Keadaan awal: `pressed`
- Baca dan ubah dari kode: `bind:pressed`

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| Toggle | `variant` | `"default" \| "outline"` | `default` | Gaya tampilan |
| Toggle | `size` | `"default" \| "sm" \| "lg"` | `default` | Ukuran |

Properti lain diteruskan ke Bits UI: https://bits-ui.com/docs/components/toggle
