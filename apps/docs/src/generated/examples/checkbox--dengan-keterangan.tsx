import { Checkbox } from "@oceanui/react/checkbox"
import { Field, FieldContent, FieldDescription, FieldLabel } from "@oceanui/react/field"

export default function Contoh() {
  return (
    <Field orientation="horizontal" className="w-full max-w-sm">
      <Checkbox id="syarat-react" defaultChecked />
      <FieldContent>
        <FieldLabel htmlFor="syarat-react">Setujui syarat layanan</FieldLabel>
        <FieldDescription>Anda bisa menutup akun kapan saja.</FieldDescription>
      </FieldContent>
    </Field>
  )
}
