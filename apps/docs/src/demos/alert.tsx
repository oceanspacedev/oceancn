import { InfoIcon, WarningCircleIcon } from "@phosphor-icons/react"
import { Alert, AlertDescription, AlertTitle } from "@oceancn/react/alert"

export default function AlertDemo() {
  return (
    <div className="grid w-full max-w-md gap-3">
      <Alert>
        <InfoIcon />
        <AlertTitle>Versi baru tersedia</AlertTitle>
        <AlertDescription>Muat ulang halaman untuk memakai versi terbaru.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <WarningCircleIcon />
        <AlertTitle>Pembayaran gagal</AlertTitle>
        <AlertDescription>Periksa kartu Anda, lalu coba lagi.</AlertDescription>
      </Alert>
    </div>
  )
}
