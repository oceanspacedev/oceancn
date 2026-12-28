import { NativeSelect, NativeSelectOption } from "@oceancn/react/native-select"

export default function Contoh() {
  return (
    <div className="grid w-full max-w-xs gap-3">
      <NativeSelect aria-label="Bank" aria-invalid="true" className="w-full">
        <NativeSelectOption value="">Pilih bank</NativeSelectOption>
        <NativeSelectOption value="bca">BCA</NativeSelectOption>
        <NativeSelectOption value="mandiri">Mandiri</NativeSelectOption>
      </NativeSelect>
      <NativeSelect aria-label="Mata uang" disabled className="w-full">
        <NativeSelectOption value="idr">Rupiah</NativeSelectOption>
      </NativeSelect>
    </div>
  )
}
