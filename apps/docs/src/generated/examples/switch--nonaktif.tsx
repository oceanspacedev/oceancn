import { Switch } from "@oceanui/react/switch"

export default function Contoh() {
  return (
    <div className="flex items-center gap-4">
      <Switch disabled aria-label="Mati dan dikunci" />
      <Switch disabled defaultChecked aria-label="Menyala dan dikunci" />
    </div>
  )
}
