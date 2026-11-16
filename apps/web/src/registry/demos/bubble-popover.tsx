import { Bubble, BubbleContent, BubbleReactions } from "@ui/base/bubble"
import { Button } from "@ui/base/button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@ui/base/popover"
import { VStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"
import { InfoIcon } from "@phosphor-icons/react/dist/csr/Info"

export default function BubblePopover() {
  return (
    <VStack gap={4} xstyle={widths.sm}>
      <Bubble align="end">
        <BubbleContent>Run the migration script.</BubbleContent>
      </Bubble>
      <Bubble variant="destructive">
        <BubbleContent>The migration stopped with an error.</BubbleContent>
        <BubbleReactions>
          <Popover>
            <PopoverTrigger
              render={<Button variant="ghost" size="icon-xs" aria-label="Show error details" />}
            >
              <InfoIcon aria-hidden="true" />
            </PopoverTrigger>
            <PopoverContent>
              <PopoverHeader>
                <PopoverTitle>Migration failed with exit code 1</PopoverTitle>
                <PopoverDescription>
                  error: relation &quot;measurements&quot; does not exist
                </PopoverDescription>
              </PopoverHeader>
            </PopoverContent>
          </Popover>
        </BubbleReactions>
      </Bubble>
    </VStack>
  )
}
