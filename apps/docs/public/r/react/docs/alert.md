# Alert (React)

Pesan penting di dalam halaman.

Pasang: `npx -y oceancn@latest add alert`

```ts
import { Alert, AlertTitle, AlertDescription, AlertAction } from "@/components/ui/alert"
```

## Contoh

```tsx
import { InfoIcon, WarningCircleIcon } from "@phosphor-icons/react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function AlertDemo() {
  return (
    <div className="grid w-full max-w-md gap-3">
      <Alert>
        <InfoIcon />
        <AlertTitle>Versi baru tersedia</AlertTitle>
        <AlertDescription>Muat ulang halaman untuk memakai versi terbaru.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <WarningCircleIcon />
        <AlertTitle>Pembayaran gagal</AlertTitle>
        <AlertDescription>Periksa kartu Anda, lalu coba lagi.</AlertDescription>
      </Alert>
    </div>
  )
}
```

### Kesalahan

```tsx
import { WarningCircleIcon } from "@phosphor-icons/react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function Contoh() {
  return (
    <Alert variant="destructive" className="max-w-md">
      <WarningCircleIcon />
      <AlertTitle>Pembayaran gagal</AlertTitle>
      <AlertDescription>Periksa kartu Anda, lalu coba lagi.</AlertDescription>
    </Alert>
  )
}
```

### Singkat

Judul saja sudah cukup kalau pesannya satu kalimat.

```tsx
import { CheckCircleIcon } from "@phosphor-icons/react"
import { Alert, AlertTitle } from "@/components/ui/alert"

export default function Contoh() {
  return (
    <Alert className="max-w-md">
      <CheckCircleIcon />
      <AlertTitle>Perubahan sudah disimpan.</AlertTitle>
    </Alert>
  )
}
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| Alert | `variant` | `"default" \| "destructive"` | `default` | Gaya tampilan |
