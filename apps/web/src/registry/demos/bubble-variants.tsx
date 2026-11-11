/* oxlint-disable jsx-a11y/prefer-tag-over-role */
import { Bubble, BubbleContent, BubbleReactions } from "@ui/base/bubble"
import { VStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"

export default function BubbleVariants() {
  return (
    <VStack gap={8} xstyle={widths.sm}>
      <Bubble align="end">
        <BubbleContent>This is the default primary bubble.</BubbleContent>
      </Bubble>
      <Bubble variant="secondary">
        <BubbleContent>
          This is the secondary variant, the neutral fill for the other side of the conversation.
        </BubbleContent>
        <BubbleReactions role="img" aria-label="Reaction: thumbs up">
          <span>👍</span>
        </BubbleReactions>
      </Bubble>
      <Bubble variant="outline" align="end">
        <BubbleContent>We can also use an outlined variant.</BubbleContent>
      </Bubble>
      <Bubble variant="destructive">
        <BubbleContent>Or a destructive variant with a reaction.</BubbleContent>
        <BubbleReactions role="img" aria-label="Reaction: fire">
          <span>🔥</span>
        </BubbleReactions>
      </Bubble>
      <Bubble variant="ghost">
        <BubbleContent>
          Ghost bubbles work for assistant text and other content that should not be framed. They
          take the full width of the container.
        </BubbleContent>
      </Bubble>
    </VStack>
  )
}
