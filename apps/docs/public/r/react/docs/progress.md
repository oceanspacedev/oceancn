# Progress (React)

Kemajuan atau pemakaian terhadap batas.

Pasang: `npx -y oceancn@latest add progress`

```ts
import { Progress } from "@/components/ui/progress"
```

## Contoh

```tsx
import { Progress } from "@/components/ui/progress"

export default function ProgressDemo() {
  return (
    <div className="w-full max-w-sm">
      <Progress value={64} aria-label="Ruang simpan terpakai" />
    </div>
  )
}
```

### Beberapa kemajuan

```tsx
import { Progress } from "@/components/ui/progress"

export default function Contoh() {
  return (
    <div className="grid w-full max-w-sm gap-4">
      <Progress value={25} aria-label="Foto terunggah" />
      <Progress value={100} aria-label="Dokumen terunggah" />
    </div>
  )
}
```

## Referensi

Properti lain diteruskan ke Base UI: https://base-ui.com/react/components/progress
