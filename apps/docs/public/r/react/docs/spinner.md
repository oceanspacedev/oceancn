# Spinner (React)

Tanda bahwa sesuatu sedang berjalan.

Pasang: `npx -y oceancn@latest add spinner`

```ts
import { Spinner } from "@/components/ui/spinner"
```

## Contoh

```tsx
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

export default function SpinnerDemo() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Spinner aria-label="Memuat" />
      <Spinner aria-label="Memuat" className="size-6" />
      <Button disabled>
        <Spinner aria-label="Memuat" data-icon="inline-start" />
        Menyimpan
      </Button>
    </div>
  )
}
```

### Ukuran

Atur dengan kelas `size-*`.

```tsx
import { Spinner } from "@/components/ui/spinner"

export default function Contoh() {
  return (
    <div className="flex items-center gap-4">
      <Spinner className="size-3" />
      <Spinner />
      <Spinner className="size-6" />
    </div>
  )
}
```

### Di dalam tombol

```tsx
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

export default function Contoh() {
  return (
    <Button variant="secondary" disabled>
      <Spinner data-icon="inline-start" />
      Mengunggah
    </Button>
  )
}
```
