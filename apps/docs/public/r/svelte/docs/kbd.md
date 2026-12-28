# Kbd (Svelte)

Tombol papan ketik.

Pasang: `npx -y oceancn@latest add kbd`

```ts
import { Kbd, KbdGroup } from "@/components/ui/kbd"
```

## Contoh

```svelte
<script lang="ts">
  import { Button } from "@/components/ui/button"
  import { Kbd, KbdGroup } from "@/components/ui/kbd"
</script>

<div class="grid gap-3 text-sm">
  <p>
    Tekan <Kbd>Esc</Kbd> untuk menutup.
  </p>
  <p class="flex items-center gap-2">
    Buka pencarian
    <KbdGroup>
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
    </KbdGroup>
  </p>
  <Button variant="secondary">
    Simpan
    <Kbd>⌘S</Kbd>
  </Button>
</div>
```

### Kombinasi

```svelte
<script lang="ts">
  import { Kbd, KbdGroup } from "@/components/ui/kbd"
</script>

<KbdGroup>
  <Kbd>Ctrl</Kbd>
  <Kbd>Shift</Kbd>
  <Kbd>P</Kbd>
</KbdGroup>
```
