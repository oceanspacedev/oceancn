import { Button } from "@oceanui/react/button"
import { Spinner } from "@oceanui/react/spinner"

export default function SpinnerDemo() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Spinner aria-label="Memuat" />
      <Spinner aria-label="Memuat" className="size-6" />
      <Button disabled>
        <Spinner aria-label="Memuat" data-icon="inline-start" />
        Menyimpan
      </Button>
    </div>
  )
}
