import { FileTextIcon, MagnifyingGlassIcon, PencilSimpleIcon } from "@phosphor-icons/react"
import { Badge } from "@oceancn/react/badge"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@oceancn/react/trace"

export default function TraceDemo() {
  return (
    <Trace className="w-full max-w-sm">
      <TraceCollapsible defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <MagnifyingGlassIcon />
            </TraceIcon>
            <TraceTitle>Mencari pesanan yang terlambat</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent className="flex flex-wrap gap-1.5">
          <Badge variant="secondary">pesanan</Badge>
          <Badge variant="secondary">pengiriman</Badge>
        </TraceCollapsibleContent>
      </TraceCollapsible>
      <TraceLine>
        <TraceIcon>
          <FileTextIcon />
        </TraceIcon>
        <TraceTitle>Membaca 12 catatan kurir</TraceTitle>
      </TraceLine>
      <TraceLine status="running">
        <TraceIcon>
          <PencilSimpleIcon />
        </TraceIcon>
        <TraceTitle>Menulis ringkasan</TraceTitle>
      </TraceLine>
    </Trace>
  )
}
