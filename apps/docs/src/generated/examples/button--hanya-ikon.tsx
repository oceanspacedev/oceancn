import { DotsThreeIcon, GearIcon } from "@phosphor-icons/react"
import { Button } from "@oceancn/react/button"

export default function Contoh() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button variant="secondary" size="icon" aria-label="Pengaturan">
        <GearIcon />
      </Button>
      <Button variant="ghost" size="icon-sm" aria-label="Opsi lain">
        <DotsThreeIcon />
      </Button>
    </div>
  )
}
