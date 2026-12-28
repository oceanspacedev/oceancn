import { DownloadSimpleIcon } from "@phosphor-icons/react"
import { Button } from "@oceancn/react/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@oceancn/react/tooltip"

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
