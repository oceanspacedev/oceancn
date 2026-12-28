# Slider (Svelte)

Memilih nilai dalam sebuah rentang.

Pasang: `npx -y oceancn@latest add slider`

```ts
import { Slider } from "@/components/ui/slider"
```

## Contoh

```svelte
<script lang="ts">
  import { Slider } from "@/components/ui/slider"
</script>

<div class="w-full max-w-sm py-2">
  <Slider value={[60]} aria-label="Volume" />
</div>
```

### Rentang

Dua nilai berarti dua pegangan.

```svelte
<script lang="ts">
  import { Slider } from "@/components/ui/slider"
</script>

<div class="w-full max-w-sm py-2">
  <Slider value={[20, 80]} aria-label="Rentang harga" />
</div>
```

### Berjenjang

```svelte
<script lang="ts">
  import { Slider } from "@/components/ui/slider"
</script>

<div class="w-full max-w-sm py-2">
  <Slider value={[50]} step={25} aria-label="Kualitas" />
</div>
```

## Referensi

- Keadaan awal: `value`
- Baca dan ubah dari kode: `bind:value`

Properti lain diteruskan ke Bits UI: https://bits-ui.com/docs/components/slider
