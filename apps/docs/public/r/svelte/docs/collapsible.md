# Collapsible (Svelte)

Satu bagian yang bisa dibuka dan ditutup.

Pasang: `npx -y oceancn@latest add collapsible`

```ts
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible"
```

## Contoh

```svelte
<script lang="ts">
  import { buttonVariants } from "@/components/ui/button"
  import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
</script>

<Collapsible open class="w-full max-w-sm">
  <CollapsibleTrigger class={buttonVariants({ variant: "secondary" })}>Lihat rincian biaya</CollapsibleTrigger>
  <CollapsibleContent>
    <dl class="mt-3 grid grid-cols-[1fr_auto] gap-y-2 text-sm">
      <dt class="text-muted-foreground">5 anggota</dt>
      <dd class="tabular-nums">Rp 450.000</dd>
      <dt class="text-muted-foreground">Ruang simpan tambahan</dt>
      <dd class="tabular-nums">Rp 75.000</dd>
    </dl>
  </CollapsibleContent>
</Collapsible>
```

## Referensi

- Keadaan awal: `open`
- Baca dan ubah dari kode: `bind:open`

Properti lain diteruskan ke Bits UI: https://bits-ui.com/docs/components/collapsible
