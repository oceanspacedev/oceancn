# Collapsible (React)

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

```tsx
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

export default function CollapsibleDemo() {
  return (
    <Collapsible defaultOpen className="w-full max-w-sm">
      <CollapsibleTrigger render={<Button variant="secondary" />}>Lihat rincian biaya</CollapsibleTrigger>
      <CollapsibleContent>
        <dl className="mt-3 grid grid-cols-[1fr_auto] gap-y-2 text-sm">
          <dt className="text-muted-foreground">5 anggota</dt>
          <dd className="tabular-nums">Rp 450.000</dd>
          <dt className="text-muted-foreground">Ruang simpan tambahan</dt>
          <dd className="tabular-nums">Rp 75.000</dd>
        </dl>
      </CollapsibleContent>
    </Collapsible>
  )
}
```

## Referensi

- Keadaan awal: `defaultOpen`
- Baca dan ubah dari kode: `open, onOpenChange`

Properti lain diteruskan ke Base UI: https://base-ui.com/react/components/collapsible
