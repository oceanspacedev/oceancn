import { Button } from "@oceanui/react/button"
import { Spinner } from "@oceanui/react/spinner"

export default function Contoh() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button disabled>
        <Spinner data-icon="inline-start" />
        Menyimpan
      </Button>
      <Button variant="secondary" disabled>Nonaktif</Button>
    </div>
  )
}
