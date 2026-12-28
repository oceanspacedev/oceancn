import { Progress } from "@oceanui/react/progress"

export default function Contoh() {
  return (
    <div className="grid w-full max-w-sm gap-4">
      <Progress value={25} aria-label="Foto terunggah" />
      <Progress value={100} aria-label="Dokumen terunggah" />
    </div>
  )
}
