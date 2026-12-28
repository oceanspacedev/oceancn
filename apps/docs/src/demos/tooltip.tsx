import { Button } from "@oceancn/react/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@oceancn/react/tooltip"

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
