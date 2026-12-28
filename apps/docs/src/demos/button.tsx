import { GearIcon, PlusIcon } from "@phosphor-icons/react"
import { Button } from "@oceanui/react/button"

export default function ButtonDemo() {
  return (
    <div className="grid justify-items-start gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button>Simpan</Button>
        <Button variant="secondary">Sekunder</Button>
        <Button variant="outline">Garis tepi</Button>
        <Button variant="ghost">Polos</Button>
        <Button variant="destructive">Hapus</Button>
        <Button variant="link">Tautan</Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="xs" variant="secondary">Sangat kecil</Button>
        <Button size="sm" variant="secondary">Kecil</Button>
        <Button variant="secondary">Standar</Button>
        <Button size="lg" variant="secondary">Besar</Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button>
          <PlusIcon data-icon="inline-start" />
          Proyek baru
        </Button>
        <Button size="icon" variant="secondary" aria-label="Pengaturan">
          <GearIcon />
        </Button>
        <Button disabled>Nonaktif</Button>
      </div>
    </div>
  )
}
