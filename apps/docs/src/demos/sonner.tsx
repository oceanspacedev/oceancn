import { toast } from "sonner"
import { Button } from "@oceanui/react/button"
import { Toaster } from "@oceanui/react/sonner"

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
