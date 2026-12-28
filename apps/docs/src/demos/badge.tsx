import { Badge } from "@oceanui/react/badge"

export default function BadgeDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>Utama</Badge>
      <Badge variant="secondary">Sekunder</Badge>
      <Badge variant="outline">Garis tepi</Badge>
      <Badge variant="destructive">Gagal</Badge>
      <Badge className="bg-success-tint text-success-text">Aktif</Badge>
      <Badge className="bg-warning-tint text-warning-text">Tertunda</Badge>
      <Badge className="bg-info-tint text-info-text">Info</Badge>
    </div>
  )
}
