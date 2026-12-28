import { Input } from "@oceanui/react/input"

export default function InputDemo() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <Input aria-label="Nama proyek" placeholder="Nama proyek" />
      <Input aria-label="Domain" defaultValue="contoh.com" />
      <Input aria-label="Domain tidak valid" aria-invalid="true" defaultValue="contoh" />
      <Input aria-label="Nonaktif" disabled placeholder="Nonaktif" />
    </div>
  )
}
