import { Button } from "@oceanui/react/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@oceanui/react/tooltip"

export default function TooltipDemo() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<Button variant="secondary" />}>Arahkan kursor</TooltipTrigger>
        <TooltipContent>Terakhir disimpan 2 menit lalu</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
