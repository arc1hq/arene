/* oxlint-disable jsx-a11y/prefer-tag-over-role */
import { Bubble, BubbleContent, BubbleReactions } from "@ui/base/bubble"
import { VStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"

export default function BubbleVariants() {
  return (
    <VStack gap={8} xstyle={widths.sm}>
      <Bubble align="end">
        <BubbleContent>The default variant has the primary fill.</BubbleContent>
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
        <BubbleContent>The outline variant has a border and no fill.</BubbleContent>
      </Bubble>
      <Bubble variant="destructive">
        <BubbleContent>The destructive variant marks errors.</BubbleContent>
        <BubbleReactions role="img" aria-label="Reaction: fire">
          <span>🔥</span>
        </BubbleReactions>
      </Bubble>
      <Bubble variant="ghost">
        <BubbleContent>
          The ghost variant has no frame. It suits assistant text and other content that reads
          better unboxed, and it takes the full width of the container.
        </BubbleContent>
      </Bubble>
    </VStack>
  )
}
