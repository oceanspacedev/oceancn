import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@oceancn/react/select"

export default function Contoh() {
  return (
    <Select defaultValue="bulanan">
      <SelectTrigger className="w-56" aria-label="Penagihan">
        <SelectValue placeholder="Pilih penagihan" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="bulanan">Setiap bulan</SelectItem>
        <SelectItem value="tahunan">Setiap tahun</SelectItem>
      </SelectContent>
    </Select>
  )
}
