# Card (React)

Wadah untuk satu topik atau satu objek.

Pasang: `npx -y oceancn@latest add card`

```ts
import {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
} from "@/components/ui/card"
```

## Contoh

```tsx
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function CardDemo() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Paket Tim</CardTitle>
        <CardDescription>Untuk tim hingga 20 orang.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Rp 450.000 per bulan, termasuk ruang simpan 100 GB.</p>
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="ghost">Bandingkan</Button>
        <Button>Pilih paket</Button>
      </CardFooter>
    </Card>
  )
}
```

### Kecil

```tsx
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function Contoh() {
  return (
    <Card size="sm" className="w-full max-w-xs">
      <CardHeader>
        <CardTitle>Pesanan hari ini</CardTitle>
        <CardDescription>Naik 12% dari kemarin.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-semibold tabular-nums">128</p>
      </CardContent>
    </Card>
  )
}
```

### Dengan tindakan di pojok

```tsx
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function Contoh() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Anggota tim</CardTitle>
        <CardDescription>8 orang punya akses.</CardDescription>
        <CardAction>
          <Button variant="secondary" size="sm">Undang</Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p>Undangan berlaku selama 7 hari.</p>
      </CardContent>
    </Card>
  )
}
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| Card | `size` | `"default" \| "sm"` | `default` | Ukuran |
