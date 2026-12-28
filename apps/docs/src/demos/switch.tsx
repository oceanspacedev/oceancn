import { Label } from "@oceanui/react/label"
import { Switch } from "@oceanui/react/switch"

export default function SwitchDemo() {
  return (
    <div className="grid gap-3">
      <Label>
        <Switch defaultChecked />
        Mode pemeliharaan
      </Label>
      <Label>
        <Switch />
        Cadangan otomatis
      </Label>
      <Label>
        <Switch size="sm" defaultChecked />
        Ukuran kecil
      </Label>
    </div>
  )
}
