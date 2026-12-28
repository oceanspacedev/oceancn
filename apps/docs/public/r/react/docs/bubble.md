# Bubble (React)

Balon teks di dalam percakapan.

Pasang: `npx -y oceancn@latest add bubble`

```ts
import {
  BubbleGroup,
  Bubble,
  BubbleContent,
  BubbleReactions,
} from "@/components/ui/bubble"
```

## Contoh

```tsx
import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "@/components/ui/bubble"

export default function BubbleDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Bubble align="end">
        <BubbleContent>Faktur bulan ini sudah dikirim?</BubbleContent>
      </Bubble>
      <BubbleGroup>
        <Bubble variant="muted">
          <BubbleContent>Sudah, tadi pagi.</BubbleContent>
        </Bubble>
        <Bubble variant="muted">
          <BubbleContent>Dua pelanggan langsung membayar.</BubbleContent>
          <BubbleReactions role="img" aria-label="Reaksi: jempol">
            <span>👍</span>
          </BubbleReactions>
        </Bubble>
      </BubbleGroup>
      <Bubble variant="tinted">
        <BubbleContent>Sisanya jatuh tempo hari Jumat.</BubbleContent>
      </Bubble>
    </div>
  )
}
```

### Varian

```tsx
import { Bubble, BubbleContent } from "@/components/ui/bubble"

export default function Contoh() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Bubble>
        <BubbleContent>Standar</BubbleContent>
      </Bubble>
      <Bubble variant="secondary">
        <BubbleContent>Sekunder</BubbleContent>
      </Bubble>
      <Bubble variant="muted">
        <BubbleContent>Redup</BubbleContent>
      </Bubble>
      <Bubble variant="outline">
        <BubbleContent>Garis tepi</BubbleContent>
      </Bubble>
      <Bubble variant="destructive">
        <BubbleContent>Gagal terkirim</BubbleContent>
      </Bubble>
    </div>
  )
}
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| Bubble | `variant` | `"default" \| "secondary" \| "muted" \| "tinted" \| "outline" \| "ghost" \| "destructive"` | `default` | Gaya tampilan |
| Bubble | `align` | `"start" \| "end"` | `start` | Rata ke sisi mana |
| BubbleReactions | `align` | `"start" \| "end"` | `end` | Rata ke sisi mana |
| BubbleReactions | `side` | `"top" \| "bottom"` | `bottom` | Muncul di sisi mana |
