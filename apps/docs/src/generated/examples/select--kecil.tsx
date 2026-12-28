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
      <SelectTrigger size="sm" className="w-40" aria-label="Jadwal">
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
