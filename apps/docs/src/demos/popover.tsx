import { Button } from "@oceanui/react/button"
import { Input } from "@oceanui/react/input"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@oceanui/react/popover"

export default function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="secondary" />}>Bagikan</PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Bagikan laporan</PopoverTitle>
          <PopoverDescription>Siapa pun yang punya tautan bisa melihatnya.</PopoverDescription>
        </PopoverHeader>
        <Input aria-label="Tautan" readOnly defaultValue="contoh.com/r/8f2k" />
      </PopoverContent>
    </Popover>
  )
}
