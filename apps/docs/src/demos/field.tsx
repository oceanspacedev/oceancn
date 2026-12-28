import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@oceanui/react/field"
import { Input } from "@oceanui/react/input"

export default function FieldDemo() {
  return (
    <FieldGroup className="w-full max-w-sm">
      <Field>
        <FieldLabel htmlFor="surel-react">Email</FieldLabel>
        <Input id="surel-react" type="email" placeholder="nama@contoh.com" />
        <FieldDescription>Dipakai untuk masuk dan menerima tagihan.</FieldDescription>
      </Field>
      <Field data-invalid="true">
        <FieldLabel htmlFor="sandi-react">Kata sandi</FieldLabel>
        <Input id="sandi-react" type="password" aria-invalid="true" defaultValue="12345" />
        <FieldError>Gunakan minimal 12 karakter.</FieldError>
      </Field>
    </FieldGroup>
  )
}
