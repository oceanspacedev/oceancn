import { Separator } from "@oceanui/react/separator"

export default function Contoh() {
  return (
    <div className="flex h-5 items-center gap-3 text-sm">
      <span>Draf</span>
      <Separator orientation="vertical" />
      <span>Diubah 5 menit lalu</span>
    </div>
  )
}
