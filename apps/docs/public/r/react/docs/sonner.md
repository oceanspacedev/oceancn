# Sonner (React)

Pesan singkat dengan pustaka Sonner.

Pasang: `npx -y oceancn@latest add sonner`

```ts
import { Toaster } from "@/components/ui/sonner"
```

## Contoh

```tsx
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Toaster } from "@/components/ui/sonner"

function send() {
  toast("Faktur dikirim", {
    description: "INV-012 ke Bumi Raya",
    action: { label: "Urungkan", onClick: () => toast("Pengiriman dibatalkan") },
  })
}

export default function SonnerDemo() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Button variant="secondary" onClick={send}>Kirim faktur</Button>
      <Button variant="secondary" onClick={() => toast.success("Perubahan tersimpan")}>Berhasil</Button>
      <Button variant="secondary" onClick={() => toast.warning("Kuota hampir habis")}>Peringatan</Button>
      <Button variant="secondary" onClick={() => toast.error("Pembayaran gagal")}>Gagal</Button>
      <Toaster />
    </div>
  )
}
```
