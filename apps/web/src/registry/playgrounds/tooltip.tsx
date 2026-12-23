import { Button } from "@ui/base/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@ui/base/tooltip"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./tooltip.controls"

export default function TooltipPlayground(props: PlaygroundValues<typeof controls>) {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" />}>Hover</TooltipTrigger>
      <TooltipContent {...props}>Pin to sidebar</TooltipContent>
    </Tooltip>
  )
}
