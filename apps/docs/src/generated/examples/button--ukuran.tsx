import { Button } from "@oceanui/react/button"

export default function Contoh() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button size="xs">Sangat kecil</Button>
      <Button size="sm">Kecil</Button>
      <Button>Standar</Button>
      <Button size="lg">Besar</Button>
    </div>
  )
}
