/* oxlint-disable jsx-a11y/prefer-tag-over-role */
import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "@ui/base/bubble"
import { VStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"

export default function BubbleGroupDemo() {
  return (
    <VStack gap={8} xstyle={widths.sm}>
      <Bubble variant="secondary">
        <BubbleContent>What are you seeing?</BubbleContent>
      </Bubble>
      <BubbleGroup>
        <Bubble align="end">
          <BubbleContent>The totals are off.</BubbleContent>
        </Bubble>
        <Bubble align="end">
          <BubbleContent>They matched this morning.</BubbleContent>
        </Bubble>
        <Bubble align="end">
          <BubbleContent>Can you find out why?</BubbleContent>
          <BubbleReactions align="start" role="img" aria-label="Reaction: eyes">
            <span>👀</span>
          </BubbleReactions>
        </Bubble>
      </BubbleGroup>
      <Bubble variant="secondary">
        <BubbleContent>
          The sum switched to 32-bit floats today. Small values now get lost next to large ones.
        </BubbleContent>
      </Bubble>
    </VStack>
  )
}
