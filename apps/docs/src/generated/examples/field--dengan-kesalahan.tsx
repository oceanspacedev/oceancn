import { Field, FieldError, FieldLabel } from "@oceanui/react/field"
import { Input } from "@oceanui/react/input"

export default function Contoh() {
  return (
    <Field data-invalid="true" className="w-full max-w-sm">
      <FieldLabel htmlFor="telepon-react">Nomor telepon</FieldLabel>
      <Input id="telepon-react" aria-invalid="true" defaultValue="0812" />
      <FieldError>Tulis 10 sampai 13 angka.</FieldError>
    </Field>
  )
}
