import { CheckCircleIcon } from "@phosphor-icons/react"
import { Alert, AlertTitle } from "@oceancn/react/alert"

export default function Contoh() {
  return (
    <Alert className="max-w-md">
      <CheckCircleIcon />
      <AlertTitle>Perubahan sudah disimpan.</AlertTitle>
    </Alert>
  )
}
