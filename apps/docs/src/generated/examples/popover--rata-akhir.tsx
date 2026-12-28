import { Button } from "@oceancn/react/button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@oceancn/react/popover"

export default function Contoh() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="secondary" />}>Tentang angka ini</PopoverTrigger>
      <PopoverContent align="end" className="w-64">
        <PopoverHeader>
          <PopoverTitle>Pendapatan bersih</PopoverTitle>
          <PopoverDescription>Sudah dikurangi pengembalian dana dan biaya bank.</PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
  )
}
