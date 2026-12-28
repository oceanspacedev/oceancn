# Aspect Ratio (React)

Menjaga perbandingan lebar dan tinggi.

Pasang: `npx -y oceancn@latest add aspect-ratio`

```ts
import { AspectRatio } from "@/components/ui/aspect-ratio"
```

## Contoh

```tsx
import { AspectRatio } from "@/components/ui/aspect-ratio"

export default function AspectRatioDemo() {
  return (
    <div className="border-border w-full max-w-md overflow-hidden rounded-lg border">
      <AspectRatio ratio={16 / 9}>
        <img src="/ombak.svg" alt="Ilustrasi ombak di laut" className="size-full object-cover" />
      </AspectRatio>
    </div>
  )
}
```

### Persegi

```tsx
import { AspectRatio } from "@/components/ui/aspect-ratio"

export default function Contoh() {
  return (
    <div className="w-40">
      <AspectRatio ratio={1} className="bg-recessed flex items-center justify-center rounded-lg text-sm">1 : 1</AspectRatio>
    </div>
  )
}
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| AspectRatio | `ratio` | `number` |  | Lebar dibagi tinggi |
