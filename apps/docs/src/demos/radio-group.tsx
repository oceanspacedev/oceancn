import { Label } from "@oceancn/react/label"
import { RadioGroup, RadioGroupItem } from "@oceancn/react/radio-group"

export default function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="bulanan">
      <Label>
        <RadioGroupItem value="bulanan" />
        Bulanan
      </Label>
      <Label>
        <RadioGroupItem value="tahunan" />
        Tahunan
      </Label>
      <Label className="opacity-50">
        <RadioGroupItem value="khusus" disabled />
        Kontrak khusus
      </Label>
    </RadioGroup>
  )
}
