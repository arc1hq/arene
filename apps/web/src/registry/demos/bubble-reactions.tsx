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
        <BubbleContent>I don&apos;t need tests, I know my code works.</BubbleContent>
        <BubbleReactions align="start" role="img" aria-label="Reactions: thumbs up, surprised">
          <span>👍</span>
          <span>😮</span>
        </BubbleReactions>
      </Bubble>
      <Bubble variant="secondary">
        <BubbleContent>
          Bold. Fine, I&apos;ll add some tests. I&apos;ll let you know when they&apos;re done.
        </BubbleContent>
        <BubbleReactions role="img" aria-label="Reactions: eyes, rocket, and 2 more">
          <span>👀</span>
          <span>🚀</span>
          <span>+2</span>
        </BubbleReactions>
      </Bubble>
      <Bubble align="end">
        <BubbleContent>Tests passed on the first try. All 142 of them. Looking good!</BubbleContent>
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
        <BubbleContent>Are you sure I can run this command?</BubbleContent>
        <BubbleReactions>
          <Button
            variant="ghost"
            size="xs"
            onClick={() => toast.add({ title: "Running the command" })}
          >
            Yes, run it
          </Button>
        </BubbleReactions>
      </Bubble>
    </VStack>
  )
}
