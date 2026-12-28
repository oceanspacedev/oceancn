import { PushPinIcon, StarIcon } from "@phosphor-icons/react"
import { Toggle } from "@oceancn/react/toggle"

export default function Contoh() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle variant="outline" defaultPressed>
        <PushPinIcon />
        Sematkan
      </Toggle>
      <Toggle variant="outline">
        <StarIcon />
        Favorit
      </Toggle>
    </div>
  )
}
