import { Button } from "@oceanui/react/button"
import { Spinner } from "@oceanui/react/spinner"

export default function Contoh() {
  return (
    <Button variant="secondary" disabled>
      <Spinner data-icon="inline-start" />
      Mengunggah
    </Button>
  )
}
