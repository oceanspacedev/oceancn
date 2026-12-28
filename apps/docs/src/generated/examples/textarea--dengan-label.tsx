import { Label } from "@oceancn/react/label"
import { Textarea } from "@oceancn/react/textarea"

export default function Contoh() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="catatan-react">Catatan</Label>
      <Textarea id="catatan-react" placeholder="Tulis catatan untuk kurir" />
    </div>
  )
}
