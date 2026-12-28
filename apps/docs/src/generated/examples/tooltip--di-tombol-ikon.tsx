import { DownloadSimpleIcon } from "@phosphor-icons/react"
import { Button } from "@oceanui/react/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@oceanui/react/tooltip"

export default function Contoh() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger aria-label="Unduh" render={<Button variant="ghost" size="icon" />}>
          <DownloadSimpleIcon />
        </TooltipTrigger>
        <TooltipContent side="right">Unduh laporan</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
