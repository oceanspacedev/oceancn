# Textarea (Svelte)

Isian teks beberapa baris.

Pasang: `npx -y oceancn@latest add textarea`

```ts
import { Textarea } from "@/components/ui/textarea"
```

## Contoh

```svelte
<script lang="ts">
  import { Label } from "@/components/ui/label"
  import { Textarea } from "@/components/ui/textarea"
</script>

<div class="grid w-full max-w-sm gap-2">
  <Label for="catatan">Catatan</Label>
  <Textarea id="catatan" placeholder="Tulis catatan untuk tim" />
</div>
```

### Dengan label

```svelte
<script lang="ts">
  import { Label } from "@/components/ui/label"
  import { Textarea } from "@/components/ui/textarea"
</script>

<div class="grid w-full max-w-sm gap-2">
  <Label for="catatan">Catatan</Label>
  <Textarea id="catatan" placeholder="Tulis catatan untuk kurir" />
</div>
```

### Tidak valid

```svelte
<script lang="ts">
  import { Textarea } from "@/components/ui/textarea"
</script>

<Textarea aria-label="Alasan" aria-invalid="true" placeholder="Alasan wajib diisi" class="max-w-sm" />
```

## Referensi

- Keadaan awal: `value`
- Baca dan ubah dari kode: `bind:value`
