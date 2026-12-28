import { Badge } from "@oceancn/react/badge"

export default function Contoh() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>Baru</Badge>
      <Badge variant="secondary">Draf</Badge>
      <Badge variant="outline">Arsip</Badge>
      <Badge variant="destructive">Gagal</Badge>
    </div>
  )
}
