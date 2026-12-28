# Progress (Svelte)

Kemajuan atau pemakaian terhadap batas.

Pasang: `npx -y oceancn@latest add progress`

```ts
import { Progress } from "@/components/ui/progress"
```

## Contoh

```svelte
<script lang="ts">
  import { Progress } from "@/components/ui/progress"
</script>

<div class="w-full max-w-sm">
  <Progress value={64} aria-label="Ruang simpan terpakai" />
</div>
```

### Beberapa kemajuan

```svelte
<script lang="ts">
  import { Progress } from "@/components/ui/progress"
</script>

<div class="grid w-full max-w-sm gap-4">
  <Progress value={25} aria-label="Foto terunggah" />
  <Progress value={100} aria-label="Dokumen terunggah" />
</div>
```

## Referensi

Properti lain diteruskan ke Bits UI: https://bits-ui.com/docs/components/progress
