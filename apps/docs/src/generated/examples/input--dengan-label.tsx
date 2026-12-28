import { Input } from "@oceanui/react/input"
import { Label } from "@oceanui/react/label"

export default function Contoh() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="proyek-react">Nama proyek</Label>
      <Input id="proyek-react" placeholder="Situs perusahaan" />
    </div>
  )
}
