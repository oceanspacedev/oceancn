import { CaretDownIcon } from "@phosphor-icons/react"
import { Button } from "@oceanui/react/button"
import { ButtonGroup } from "@oceanui/react/button-group"

export default function Contoh() {
  return (
    <ButtonGroup>
      <Button>Terbitkan</Button>
      <Button size="icon" aria-label="Pilihan lain">
        <CaretDownIcon />
      </Button>
    </ButtonGroup>
  )
}
