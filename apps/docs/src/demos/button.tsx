import { PlusIcon } from "@phosphor-icons/react"
import { Button } from "@oceancn/react/button"

export default function ButtonDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button>Simpan</Button>
      <Button variant="secondary">
        <PlusIcon data-icon="inline-start" />
        Proyek baru
      </Button>
    </div>
  )
}
