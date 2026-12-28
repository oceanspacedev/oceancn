import { MinusIcon, PlusIcon } from "@phosphor-icons/react"
import { Button } from "@oceancn/react/button"
import { ButtonGroup } from "@oceancn/react/button-group"

export default function Contoh() {
  return (
    <ButtonGroup orientation="vertical" aria-label="Perbesaran">
      <Button variant="secondary" size="icon" aria-label="Perbesar">
        <PlusIcon />
      </Button>
      <Button variant="secondary" size="icon" aria-label="Perkecil">
        <MinusIcon />
      </Button>
    </ButtonGroup>
  )
}
