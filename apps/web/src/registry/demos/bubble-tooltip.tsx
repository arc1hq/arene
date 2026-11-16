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
        <BubbleContent>Did you rename the config key?</BubbleContent>
      </Bubble>
      <Bubble align="end">
        <BubbleContent>Yes, and I updated both files that read it.</BubbleContent>
        <BubbleReactions>
          <Tooltip>
            <TooltipTrigger
              render={<Button variant="ghost" size="icon-xs" aria-label="Read receipt" />}
            >
              <ChecksIcon aria-hidden="true" />
            </TooltipTrigger>
            <TooltipContent>Read on Mar 14, 2026 at 3:15 PM</TooltipContent>
          </Tooltip>
        </BubbleReactions>
      </Bubble>
    </VStack>
  )
}
