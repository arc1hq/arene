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
        <BubbleContent>Run the build script.</BubbleContent>
      </Bubble>
      <Bubble variant="destructive">
        <BubbleContent>Failed to run the command.</BubbleContent>
        <BubbleReactions>
          <Popover>
            <PopoverTrigger
              render={<Button variant="ghost" size="icon-xs" aria-label="Show error details" />}
            >
              <InfoIcon aria-hidden="true" />
            </PopoverTrigger>
            <PopoverContent>
              <PopoverHeader>
                <PopoverTitle>Command failed with exit code 1</PopoverTitle>
                <PopoverDescription>
                  ENOENT: no such file or directory, open pnpm-lock.yaml
                </PopoverDescription>
              </PopoverHeader>
            </PopoverContent>
          </Popover>
        </BubbleReactions>
      </Bubble>
    </VStack>
  )
}
