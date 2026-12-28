import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@oceanui/react/select"

export default function Contoh() {
  return (
    <Select>
      <SelectTrigger aria-invalid="true" className="w-56" aria-label="Jadwal wajib">
        <SelectValue placeholder="Pilih jadwal" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="Harian">Harian</SelectItem>
        <SelectItem value="Mingguan">Mingguan</SelectItem>
        <SelectItem value="Bulanan">Bulanan</SelectItem>
      </SelectContent>
    </Select>
  )
}
