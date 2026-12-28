import { Checkbox } from "@oceanui/react/checkbox"
import { Input } from "@oceanui/react/input"
import { Label } from "@oceanui/react/label"

export default function LabelDemo() {
  return (
    <div className="grid w-full max-w-xs gap-4">
      <div className="grid gap-2">
        <Label htmlFor="label-email-react">Email</Label>
        <Input id="label-email-react" type="email" placeholder="nama@contoh.com" />
      </div>
      <Label>
        <Checkbox />
        Ingat saya di perangkat ini
      </Label>
    </div>
  )
}
