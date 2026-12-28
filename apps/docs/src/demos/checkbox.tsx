import { Checkbox } from "@oceanui/react/checkbox"
import { Label } from "@oceanui/react/label"

export default function CheckboxDemo() {
  return (
    <div className="grid gap-3">
      <Label>
        <Checkbox defaultChecked />
        Kirim ringkasan mingguan
      </Label>
      <Label>
        <Checkbox indeterminate />
        Kirim ke sebagian anggota
      </Label>
      <Label>
        <Checkbox />
        Kirim pemberitahuan masuk
      </Label>
      <Label>
        <Checkbox aria-invalid="true" />
        Setujui syarat layanan
      </Label>
      <Label className="opacity-50">
        <Checkbox disabled />
        Dikunci oleh admin
      </Label>
    </div>
  )
}
