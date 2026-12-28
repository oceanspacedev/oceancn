import { ArrowRightIcon, PlusIcon } from "@phosphor-icons/react"
import { Button } from "@oceancn/react/button"

export default function Contoh() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button>
        <PlusIcon data-icon="inline-start" />
        Proyek baru
      </Button>
      <Button variant="secondary">
        Lanjut
        <ArrowRightIcon data-icon="inline-end" />
      </Button>
    </div>
  )
}
