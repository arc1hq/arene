/* oxlint-disable jsx-a11y/prefer-tag-over-role */
import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "@ui/base/bubble"
import { VStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"

export default function BubbleDemo() {
  return (
    <VStack gap={8} xstyle={widths.sm}>
      <Bubble align="end">
        <BubbleContent>Hey there! What&apos;s up?</BubbleContent>
      </Bubble>
      <BubbleGroup>
        <Bubble variant="secondary">
          <BubbleContent>Hey! Want to see chat bubbles?</BubbleContent>
        </Bubble>
        <Bubble variant="secondary">
          <BubbleContent>
            I can group messages, switch sides, and keep the whole thread easy to scan.
          </BubbleContent>
          <BubbleReactions role="img" aria-label="Reaction: thumbs up">
            <span>👍</span>
          </BubbleReactions>
        </Bubble>
      </BubbleGroup>
      <Bubble align="end">
        <BubbleContent>Sure. Hit me with your best demo.</BubbleContent>
      </Bubble>
      <Bubble variant="secondary">
        <BubbleContent>
          Yes. You are reading a demo that is demoing itself. Very meta. Very on-brand.
        </BubbleContent>
        <BubbleReactions role="img" aria-label="Reactions: thumbs up, fire, eyes, and 2 more">
          <span>👍</span>
          <span>🔥</span>
          <span>👀</span>
          <span>+2</span>
        </BubbleReactions>
      </Bubble>
    </VStack>
  )
}
