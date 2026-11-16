/* oxlint-disable jsx-a11y/prefer-tag-over-role */
import { Bubble, BubbleContent, BubbleReactions } from "@ui/base/bubble"
import { Button } from "@ui/base/button"
import { VStack } from "@ui/base/stack"
import { toast } from "@ui/base/toast"
import { widths } from "@ui/theme/widths"

export default function BubbleReactionsDemo() {
  return (
    <VStack gap={12} xstyle={widths.sm}>
      <Bubble variant="secondary" align="end">
        <BubbleContent>The function is pure, so I left the tests out.</BubbleContent>
        <BubbleReactions align="start" role="img" aria-label="Reactions: thumbs up, surprised">
          <span>👍</span>
          <span>😮</span>
        </BubbleReactions>
      </Bubble>
      <Bubble variant="secondary">
        <BubbleContent>
          Pure functions are the easiest to test. I&apos;ll write a few property tests and report
          back.
        </BubbleContent>
        <BubbleReactions role="img" aria-label="Reactions: eyes, rocket, and 2 more">
          <span>👀</span>
          <span>🚀</span>
          <span>+2</span>
        </BubbleReactions>
      </Bubble>
      <Bubble align="end">
        <BubbleContent>All 200 generated cases pass, including the empty input.</BubbleContent>
        <BubbleReactions
          side="top"
          align="start"
          role="img"
          aria-label="Reactions: party popper, clapping hands"
        >
          <span>🎉</span>
          <span>👏</span>
        </BubbleReactions>
      </Bubble>
      <Bubble variant="destructive">
        <BubbleContent>This deletes the old fixtures. Should I run it?</BubbleContent>
        <BubbleReactions>
          <Button
            variant="ghost"
            size="xs"
            onClick={() => toast.add({ title: "Deleting the old fixtures" })}
          >
            Delete them
          </Button>
        </BubbleReactions>
      </Bubble>
    </VStack>
  )
}
