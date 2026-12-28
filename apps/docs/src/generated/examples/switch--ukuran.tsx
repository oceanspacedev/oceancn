import { Switch } from "@oceancn/react/switch"

export default function Contoh() {
  return (
    <div className="flex items-center gap-4">
      <Switch size="sm" defaultChecked aria-label="Kecil" />
      <Switch defaultChecked aria-label="Standar" />
    </div>
  )
}
