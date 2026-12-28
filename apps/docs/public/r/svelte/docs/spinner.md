# Spinner (Svelte)

Tanda bahwa sesuatu sedang berjalan.

Pasang: `npx -y oceancn@latest add spinner`

```ts
import { Spinner } from "@/components/ui/spinner"
```

## Contoh

```svelte
<script lang="ts">
  import { Button } from "@/components/ui/button"
  import { Spinner } from "@/components/ui/spinner"
</script>

<div class="flex flex-wrap items-center gap-6">
  <Spinner aria-label="Memuat" />
  <Spinner aria-label="Memuat" class="size-6" />
  <Button disabled>
    <Spinner aria-label="Memuat" data-icon="inline-start" />
    Menyimpan
  </Button>
</div>
```

### Ukuran

Atur dengan kelas `size-*`.

```svelte
<script lang="ts">
  import { Spinner } from "@/components/ui/spinner"
</script>

<div class="flex items-center gap-4">
  <Spinner class="size-3" />
  <Spinner />
  <Spinner class="size-6" />
</div>
```

### Di dalam tombol

```svelte
<script lang="ts">
  import { Button } from "@/components/ui/button"
  import { Spinner } from "@/components/ui/spinner"
</script>

<Button variant="secondary" disabled>
  <Spinner data-icon="inline-start" />
  Mengunggah
</Button>
```
