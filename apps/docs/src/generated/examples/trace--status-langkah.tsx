import { CheckIcon, PencilSimpleIcon, WarningCircleIcon } from "@phosphor-icons/react"
import { Trace, TraceIcon, TraceLine, TraceTitle } from "@oceancn/react/trace"

export default function Contoh() {
  return (
    <Trace className="w-full max-w-sm">
      <TraceLine>
        <TraceIcon>
          <CheckIcon />
        </TraceIcon>
        <TraceTitle>Data diambil</TraceTitle>
      </TraceLine>
      <TraceLine status="error">
        <TraceIcon>
          <WarningCircleIcon />
        </TraceIcon>
        <TraceTitle>Ongkos kirim tidak ditemukan</TraceTitle>
      </TraceLine>
      <TraceLine status="pending">
        <TraceIcon>
          <PencilSimpleIcon />
        </TraceIcon>
        <TraceTitle>Menulis laporan</TraceTitle>
      </TraceLine>
    </Trace>
  )
}
