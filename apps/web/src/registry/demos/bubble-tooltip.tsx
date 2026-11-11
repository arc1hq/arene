import { Bubble, BubbleContent, BubbleReactions } from "@ui/base/bubble"
import { Button } from "@ui/base/button"
import { VStack } from "@ui/base/stack"
import { Tooltip, TooltipContent, TooltipTrigger } from "@ui/base/tooltip"
import { widths } from "@ui/theme/widths"
import { ChecksIcon } from "@phosphor-icons/react/dist/csr/Checks"

export default function BubbleTooltip() {
  return (
    <VStack gap={4} xstyle={widths.sm}>
      <Bubble variant="secondary">
        <BubbleContent>Did you remove the stale route?</BubbleContent>
      </Bubble>
      <Bubble align="end">
        <BubbleContent>Yes, removed it from the registry.</BubbleContent>
        <BubbleReactions>
          <Tooltip>
            <TooltipTrigger
              render={<Button variant="ghost" size="icon-xs" aria-label="Read receipt" />}
            >
              <ChecksIcon aria-hidden="true" />
            </TooltipTrigger>
            <TooltipContent>Read on Jan 5, 2026 at 4:32 PM</TooltipContent>
          </Tooltip>
        </BubbleReactions>
      </Bubble>
    </VStack>
  )
}
