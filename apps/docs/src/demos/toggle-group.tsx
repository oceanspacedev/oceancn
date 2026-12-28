import { TextBIcon, TextItalicIcon, TextUnderlineIcon } from "@phosphor-icons/react"
import { ToggleGroup, ToggleGroupItem } from "@oceancn/react/toggle-group"

export default function ToggleGroupDemo() {
  return (
    <ToggleGroup variant="outline" multiple defaultValue={["tebal"]}>
      <ToggleGroupItem value="tebal" aria-label="Tebal">
        <TextBIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="miring" aria-label="Miring">
        <TextItalicIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="garis-bawah" aria-label="Garis bawah">
        <TextUnderlineIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
