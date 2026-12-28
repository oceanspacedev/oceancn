import { MagnifyingGlassIcon } from "@phosphor-icons/react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@oceancn/react/input-group"

export default function InputGroupDemo() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <InputGroup>
        <InputGroupAddon>
          <MagnifyingGlassIcon />
        </InputGroupAddon>
        <InputGroupInput aria-label="Cari proyek" placeholder="Cari proyek" />
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="Subdomain" placeholder="nama-tim" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>.contoh.com</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}
