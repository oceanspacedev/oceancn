# Toast (React)

Pesan singkat yang hilang sendiri.

Pasang: `npx -y oceancn@latest add toast`

```ts
import { Toaster } from "@/components/ui/toast"
```

## Contoh

```tsx
import { Button } from "@/components/ui/button"
import { toast, Toaster } from "@/components/ui/toast"

function send() {
  const id = toast.add({
    title: "Faktur dikirim",
    description: "INV-012 ke Bumi Raya",
    actionProps: { children: "Urungkan", onClick: () => toast.close(id) },
  })
}

export default function ToastDemo() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Button variant="secondary" onClick={send}>Kirim faktur</Button>
      <Button
        variant="secondary"
        onClick={() => toast.add({ title: "Perubahan tersimpan", type: "success" })}
      >
        Berhasil
      </Button>
      <Button
        variant="secondary"
        onClick={() => toast.add({ title: "Kuota hampir habis", type: "warning" })}
      >
        Peringatan
      </Button>
      <Button
        variant="secondary"
        onClick={() => toast.add({ title: "Pembayaran gagal", type: "error" })}
      >
        Gagal
      </Button>
      <Toaster />
    </div>
  )
}
```
