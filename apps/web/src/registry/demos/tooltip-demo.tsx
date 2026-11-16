import { Button } from "@ui/base/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@ui/base/tooltip"

export default function TooltipDemo() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" />}>Hover</TooltipTrigger>
      <TooltipContent>Pin to sidebar</TooltipContent>
    </Tooltip>
  )
}
