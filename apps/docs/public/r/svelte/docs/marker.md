# Marker (Svelte)

Catatan kecil di antara pesan.

Pasang: `npx -y oceancn@latest add marker`

```ts
import { Marker, MarkerIcon, MarkerContent } from "@/components/ui/marker"
```

## Contoh

```svelte
<script lang="ts">
  import MagnifyingGlassIcon from "phosphor-svelte/lib/MagnifyingGlassIcon"
  import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker"
  import { Spinner } from "@/components/ui/spinner"
</script>

<div class="grid w-full max-w-sm gap-6">
  <Marker>
    <MarkerIcon>
      <MagnifyingGlassIcon />
    </MarkerIcon>
    <MarkerContent>Mencari di 4 dokumen</MarkerContent>
  </Marker>
  <Marker role="status">
    <MarkerIcon>
      <Spinner aria-label="Memuat" />
    </MarkerIcon>
    <MarkerContent class="shimmer">Sedang berpikir</MarkerContent>
  </Marker>
  <Marker variant="separator">
    <MarkerContent>Hari ini</MarkerContent>
  </Marker>
</div>
```

### Dengan garis bawah

```svelte
<script lang="ts">
  import { Marker, MarkerContent } from "@/components/ui/marker"
</script>

<Marker variant="border" class="w-full max-w-sm">
  <MarkerContent>Percakapan dipindah ke tim Tagihan</MarkerContent>
</Marker>
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| Marker | `variant` | `"default" \| "separator" \| "border"` | `default` | Gaya tampilan |
