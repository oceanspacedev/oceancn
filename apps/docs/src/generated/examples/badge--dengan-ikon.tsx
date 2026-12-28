import { CheckCircleIcon } from "@phosphor-icons/react"
import { Badge } from "@oceancn/react/badge"

export default function Contoh() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="secondary">
        <CheckCircleIcon data-icon="inline-start" />
        Terverifikasi
      </Badge>
    </div>
  )
}
