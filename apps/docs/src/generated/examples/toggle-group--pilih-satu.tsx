import { TextAlignCenterIcon, TextAlignLeftIcon, TextAlignRightIcon } from "@phosphor-icons/react"
import { ToggleGroup, ToggleGroupItem } from "@oceancn/react/toggle-group"

export default function Contoh() {
  return (
    <ToggleGroup variant="outline" defaultValue={["kiri"]}>
      <ToggleGroupItem value="kiri" aria-label="Rata kiri">
        <TextAlignLeftIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="tengah" aria-label="Rata tengah">
        <TextAlignCenterIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="kanan" aria-label="Rata kanan">
        <TextAlignRightIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
