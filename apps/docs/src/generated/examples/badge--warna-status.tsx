import { Badge } from "@oceancn/react/badge"

export default function Contoh() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge className="bg-success-tint text-success-text">Lunas</Badge>
      <Badge className="bg-warning-tint text-warning-text">Tertunda</Badge>
      <Badge className="bg-destructive-tint text-destructive-text">Telat</Badge>
      <Badge className="bg-info-tint text-info-text">Diproses</Badge>
    </div>
  )
}
