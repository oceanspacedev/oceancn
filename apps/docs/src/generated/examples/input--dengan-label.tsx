import { Input } from "@oceancn/react/input"
import { Label } from "@oceancn/react/label"

export default function Contoh() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="proyek-react">Nama proyek</Label>
      <Input id="proyek-react" placeholder="Situs perusahaan" />
    </div>
  )
}
