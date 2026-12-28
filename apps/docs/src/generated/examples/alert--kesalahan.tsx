import { WarningCircleIcon } from "@phosphor-icons/react"
import { Alert, AlertDescription, AlertTitle } from "@oceancn/react/alert"

export default function Contoh() {
  return (
    <Alert variant="destructive" className="max-w-md">
      <WarningCircleIcon />
      <AlertTitle>Pembayaran gagal</AlertTitle>
      <AlertDescription>Periksa kartu Anda, lalu coba lagi.</AlertDescription>
    </Alert>
  )
}
