# Button (React)

Memicu sebuah tindakan. Pakai satu tombol utama per bagian.

Pasang: `npx -y oceancn@latest add button`

```ts
import { Button } from "@/components/ui/button"
```

## Contoh

```tsx
import { PlusIcon } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"

export default function ButtonDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button>Simpan</Button>
      <Button variant="secondary">
        <PlusIcon data-icon="inline-start" />
        Proyek baru
      </Button>
    </div>
  )
}
```

### Varian

Pakai satu tombol utama per bagian. Sisanya sekunder, garis tepi atau polos.

```tsx
import { Button } from "@/components/ui/button"

export default function Contoh() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button>Simpan</Button>
      <Button variant="secondary">Batal</Button>
      <Button variant="outline">Pratinjau</Button>
      <Button variant="ghost">Lewati</Button>
      <Button variant="destructive">Hapus</Button>
      <Button variant="link">Pelajari</Button>
    </div>
  )
}
```

### Ukuran

```tsx
import { Button } from "@/components/ui/button"

export default function Contoh() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button size="xs">Sangat kecil</Button>
      <Button size="sm">Kecil</Button>
      <Button>Standar</Button>
      <Button size="lg">Besar</Button>
    </div>
  )
}
```

### Dengan ikon

Beri tahu di sisi mana ikonnya dengan `data-icon`, supaya jarak tepinya pas.

```tsx
import { ArrowRightIcon, PlusIcon } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"

export default function Contoh() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button>
        <PlusIcon data-icon="inline-start" />
        Proyek baru
      </Button>
      <Button variant="secondary">
        Lanjut
        <ArrowRightIcon data-icon="inline-end" />
      </Button>
    </div>
  )
}
```

### Hanya ikon

Selalu tulis `aria-label`, karena pembaca layar tidak melihat ikonnya.

```tsx
import { DotsThreeIcon, GearIcon } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"

export default function Contoh() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button variant="secondary" size="icon" aria-label="Pengaturan">
        <GearIcon />
      </Button>
      <Button variant="ghost" size="icon-sm" aria-label="Opsi lain">
        <DotsThreeIcon />
      </Button>
    </div>
  )
}
```

### Sedang memuat

```tsx
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

export default function Contoh() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button disabled>
        <Spinner data-icon="inline-start" />
        Menyimpan
      </Button>
      <Button variant="secondary" disabled>Nonaktif</Button>
    </div>
  )
}
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| Button | `variant` | `"default" \| "outline" \| "secondary" \| "ghost" \| "destructive" \| "link"` | `default` | Gaya tampilan |
| Button | `size` | `"default" \| "xs" \| "sm" \| "lg" \| "icon" \| "icon-xs" \| "icon-sm" \| "icon-lg"` | `default` | Ukuran |
