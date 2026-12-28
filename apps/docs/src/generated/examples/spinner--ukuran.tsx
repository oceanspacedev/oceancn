import { Spinner } from "@oceanui/react/spinner"

export default function Contoh() {
  return (
    <div className="flex items-center gap-4">
      <Spinner className="size-3" />
      <Spinner />
      <Spinner className="size-6" />
    </div>
  )
}
