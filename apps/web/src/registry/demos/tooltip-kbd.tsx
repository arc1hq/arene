import { Button } from "@ui/base/button"
import { Kbd, KbdGroup } from "@ui/base/kbd"
import { HStack } from "@ui/base/stack"
import { Tooltip, TooltipContent, TooltipTrigger } from "@ui/base/tooltip"

export default function TooltipKbd() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" />}>Save</TooltipTrigger>
      <TooltipContent>
        <HStack gap={2} align="center">
          Save changes
          <KbdGroup>
            <Kbd>⌘</Kbd>
            <Kbd>S</Kbd>
          </KbdGroup>
        </HStack>
      </TooltipContent>
    </Tooltip>
  )
}
