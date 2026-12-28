import { Field, FieldDescription, FieldLabel } from "@oceanui/react/field"
import { Input } from "@oceanui/react/input"

export default function Contoh() {
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel htmlFor="nama-toko-react">Nama toko</FieldLabel>
      <Input id="nama-toko-react" placeholder="Toko Laut" />
      <FieldDescription>Terlihat di faktur pelanggan.</FieldDescription>
    </Field>
  )
}
