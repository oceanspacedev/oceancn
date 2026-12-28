# Empty (React)

Keadaan kosong, beserta langkah berikutnya.

Pasang: `npx -y oceancn@latest add empty`

```ts
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
  EmptyMedia,
} from "@/components/ui/empty"
```

## Contoh

```tsx
import { FolderOpenIcon } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"

export default function EmptyDemo() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FolderOpenIcon />
        </EmptyMedia>
        <EmptyTitle>Belum ada proyek</EmptyTitle>
        <EmptyDescription>Buat proyek pertama untuk mulai mengundang tim.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button>Buat proyek</Button>
      </EmptyContent>
    </Empty>
  )
}
```

### Hasil pencarian kosong

```tsx
import { MagnifyingGlassIcon } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"

export default function Contoh() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <MagnifyingGlassIcon />
        </EmptyMedia>
        <EmptyTitle>Tidak ada yang cocok</EmptyTitle>
        <EmptyDescription>Coba kata lain, atau hapus filternya.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="secondary">Hapus filter</Button>
      </EmptyContent>
    </Empty>
  )
}
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| EmptyMedia | `variant` | `"default" \| "icon"` | `default` | Gaya tampilan |
