import { CopyIcon } from "@phosphor-icons/react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@oceancn/react/input-group"

export default function Contoh() {
  return (
    <InputGroup className="max-w-sm">
      <InputGroupInput aria-label="Tautan undangan" readOnly defaultValue="contoh.com/u/8f2k" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton size="icon-xs" aria-label="Salin tautan">
          <CopyIcon />
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  )
}
