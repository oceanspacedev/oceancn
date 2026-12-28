import { Button } from "@oceancn/react/button"
import { Spinner } from "@oceancn/react/spinner"

export default function Contoh() {
  return (
    <Button variant="secondary" disabled>
      <Spinner data-icon="inline-start" />
      Mengunggah
    </Button>
  )
}
