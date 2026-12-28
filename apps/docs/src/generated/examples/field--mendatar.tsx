import { Field, FieldContent, FieldDescription, FieldLabel } from "@oceancn/react/field"
import { Switch } from "@oceancn/react/switch"

export default function Contoh() {
  return (
    <Field orientation="horizontal" className="w-full max-w-sm">
      <FieldContent>
        <FieldLabel htmlFor="laporan-react">Laporan mingguan</FieldLabel>
        <FieldDescription>Dikirim setiap Senin pagi.</FieldDescription>
      </FieldContent>
      <Switch id="laporan-react" defaultChecked />
    </Field>
  )
}
