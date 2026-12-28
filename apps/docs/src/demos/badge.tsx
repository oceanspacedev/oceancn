import { Badge } from "@oceanui/react/badge"

export default function BadgeDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>Baru</Badge>
      <Badge variant="secondary">Draf</Badge>
      <Badge className="bg-success-tint text-success-text">Lunas</Badge>
    </div>
  )
}
