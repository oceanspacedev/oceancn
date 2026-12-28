import { Label } from "@oceanui/react/label"
import { Textarea } from "@oceanui/react/textarea"

export default function TextareaDemo() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="catatan-react">Catatan</Label>
      <Textarea id="catatan-react" placeholder="Tulis catatan untuk tim" />
    </div>
  )
}
