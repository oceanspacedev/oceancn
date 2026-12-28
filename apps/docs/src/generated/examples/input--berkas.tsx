import { Input } from "@oceancn/react/input"
import { Label } from "@oceancn/react/label"

export default function Contoh() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="logo-react">Logo</Label>
      <Input id="logo-react" type="file" />
    </div>
  )
}
