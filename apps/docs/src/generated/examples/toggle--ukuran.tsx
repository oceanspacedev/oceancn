import { Toggle } from "@oceanui/react/toggle"

export default function Contoh() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle size="sm" variant="outline">Kecil</Toggle>
      <Toggle variant="outline">Standar</Toggle>
      <Toggle size="lg" variant="outline">Besar</Toggle>
    </div>
  )
}
