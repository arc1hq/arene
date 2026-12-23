/* oxlint-disable jsx-a11y/prefer-tag-over-role */
import { Bubble, BubbleContent, BubbleReactions } from "@ui/base/bubble"
import { VStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./bubble.controls"

export default function BubblePlayground({
  variant,
  align,
  side,
}: PlaygroundValues<typeof controls>) {
  return (
    <VStack xstyle={widths.sm}>
      <Bubble variant={variant} align={align}>
        <BubbleContent>This deletes the old fixtures. Run it?</BubbleContent>
        <BubbleReactions side={side} role="img" aria-label="Reaction: thumbs up">
          <span>👍</span>
        </BubbleReactions>
      </Bubble>
    </VStack>
  )
}
