import { Button } from "@oceanui/react/button"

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
