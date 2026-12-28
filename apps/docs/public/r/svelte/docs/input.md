# Input (Svelte)

Isian teks satu baris.

Pasang: `npx -y oceancn@latest add input`

```ts
import { Input } from "@/components/ui/input"
```

## Contoh

```svelte
<script lang="ts">
  import { Input } from "@/components/ui/input"
</script>

<Input aria-label="Nama proyek" placeholder="Nama proyek" class="max-w-sm" />
```

### Dengan label

```svelte
<script lang="ts">
  import { Input } from "@/components/ui/input"
  import { Label } from "@/components/ui/label"
</script>

<div class="grid w-full max-w-sm gap-2">
  <Label for="proyek">Nama proyek</Label>
  <Input id="proyek" placeholder="Situs perusahaan" />
</div>
```

### Tidak valid

`aria-invalid` memberi tepi merah dan memberi tahu pembaca layar.

```svelte
<script lang="ts">
  import { Input } from "@/components/ui/input"
</script>

<Input aria-label="Domain" aria-invalid="true" value="contoh" class="max-w-sm" />
```

### Nonaktif

```svelte
<script lang="ts">
  import { Input } from "@/components/ui/input"
</script>

<Input aria-label="Kode pelanggan" disabled value="PLG-0042" class="max-w-sm" />
```

### Berkas

```svelte
<script lang="ts">
  import { Input } from "@/components/ui/input"
  import { Label } from "@/components/ui/label"
</script>

<div class="grid w-full max-w-sm gap-2">
  <Label for="logo">Logo</Label>
  <Input id="logo" type="file" />
</div>
```

## Referensi

- Keadaan awal: `value`
- Baca dan ubah dari kode: `bind:value`
