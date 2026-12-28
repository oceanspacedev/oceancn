import { Progress } from "@oceancn/react/progress"

export default function ProgressDemo() {
  return (
    <div className="w-full max-w-sm">
      <Progress value={64} aria-label="Ruang simpan terpakai" />
    </div>
  )
}
