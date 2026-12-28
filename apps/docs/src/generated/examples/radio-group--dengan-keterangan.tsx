import { Field, FieldContent, FieldDescription, FieldLabel } from "@oceancn/react/field"
import { RadioGroup, RadioGroupItem } from "@oceancn/react/radio-group"

export default function Contoh() {
  return (
    <RadioGroup defaultValue="reguler" className="w-full max-w-sm">
      <Field orientation="horizontal">
        <RadioGroupItem value="reguler" id="reguler-react" />
        <FieldContent>
          <FieldLabel htmlFor="reguler-react">Reguler</FieldLabel>
          <FieldDescription>Tiba dalam 3 sampai 5 hari.</FieldDescription>
        </FieldContent>
      </Field>
      <Field orientation="horizontal">
        <RadioGroupItem value="kilat" id="kilat-react" />
        <FieldContent>
          <FieldLabel htmlFor="kilat-react">Kilat</FieldLabel>
          <FieldDescription>Tiba besok, tambah Rp 15.000.</FieldDescription>
        </FieldContent>
      </Field>
    </RadioGroup>
  )
}
