import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@oceancn/react/input-group"

export default function Contoh() {
  return (
    <InputGroup className="max-w-sm">
      <InputGroupAddon>
        <InputGroupText>Rp</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput aria-label="Harga" placeholder="0" />
      <InputGroupAddon align="inline-end">
        <InputGroupText>per bulan</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  )
}
