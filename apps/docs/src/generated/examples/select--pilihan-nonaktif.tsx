import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@oceancn/react/select"

export default function Contoh() {
  return (
    <Select>
      <SelectTrigger className="w-56" aria-label="Paket">
        <SelectValue placeholder="Pilih paket" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="Gratis">Gratis</SelectItem>
        <SelectItem value="Tim">Tim</SelectItem>
        <SelectItem value="Khusus" disabled>Khusus</SelectItem>
      </SelectContent>
    </Select>
  )
}
