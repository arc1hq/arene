import { Bubble, BubbleContent } from "@ui/base/bubble"
import { VStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"

export default function BubbleAlignment() {
  return (
    <VStack gap={8} xstyle={widths.sm}>
      <Bubble variant="secondary">
        <BubbleContent>
          Start is the default side. It suits the other person in the conversation.
        </BubbleContent>
      </Bubble>
      <Bubble align="end">
        <BubbleContent>
          End moves the bubble to the far side. It suits the user&apos;s own messages.
        </BubbleContent>
      </Bubble>
    </VStack>
  )
}
