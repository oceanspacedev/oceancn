import { PushPinIcon, TextBIcon, TextItalicIcon } from "@phosphor-icons/react"
import { Toggle } from "@oceancn/react/toggle"

export default function ToggleDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle aria-label="Tebal" defaultPressed>
        <TextBIcon />
      </Toggle>
      <Toggle aria-label="Miring">
        <TextItalicIcon />
      </Toggle>
      <Toggle variant="outline">
        <PushPinIcon />
        Sematkan
      </Toggle>
      <Toggle disabled>Nonaktif</Toggle>
    </div>
  )
}
