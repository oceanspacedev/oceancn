# Label (React)

Nama untuk sebuah isian.

Pasang: `npx -y oceancn@latest add label`

```ts
import { Label } from "@/components/ui/label"
```

## Contoh

```tsx
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function LabelDemo() {
  return (
    <div className="grid w-full max-w-xs gap-4">
      <div className="grid gap-2">
        <Label htmlFor="label-email">Email</Label>
        <Input id="label-email" type="email" placeholder="nama@contoh.com" />
      </div>
      <Label>
        <Checkbox />
        Ingat saya di perangkat ini
      </Label>
    </div>
  )
}
```

### Untuk checkbox

Letakkan kontrolnya di dalam label, supaya teksnya ikut bisa diklik.

```tsx
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

export default function Contoh() {
  return (
    <Label>
      <Checkbox />
      Ingat perangkat ini
    </Label>
  )
}
```
