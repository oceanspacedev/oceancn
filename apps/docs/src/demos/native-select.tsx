import { Label } from "@oceancn/react/label"
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@oceancn/react/native-select"

export default function NativeSelectDemo() {
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="zona-react">Zona waktu</Label>
      <NativeSelect id="zona-react" className="w-full" defaultValue="wib">
        <NativeSelectOptGroup label="Indonesia">
          <NativeSelectOption value="wib">WIB, Jakarta</NativeSelectOption>
          <NativeSelectOption value="wita">WITA, Makassar</NativeSelectOption>
          <NativeSelectOption value="wit">WIT, Jayapura</NativeSelectOption>
        </NativeSelectOptGroup>
        <NativeSelectOptGroup label="Lainnya">
          <NativeSelectOption value="sgt">Singapura</NativeSelectOption>
        </NativeSelectOptGroup>
      </NativeSelect>
    </div>
  )
}
