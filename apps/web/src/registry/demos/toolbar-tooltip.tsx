import { TextBIcon } from "@phosphor-icons/react/dist/csr/TextB"
import { Toolbar, ToolbarButton } from "@ui/base/toolbar"
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@ui/base/tooltip"
export default function ToolbarTooltip() {
  return (
    <TooltipProvider>
      <Toolbar aria-label="Text">
        <Tooltip>
          <TooltipTrigger render={<ToolbarButton aria-label="Bold" size="icon" />}>
            <TextBIcon aria-hidden="true" />
          </TooltipTrigger>
          <TooltipContent>Bold</TooltipContent>
        </Tooltip>
      </Toolbar>
    </TooltipProvider>
  )
}
