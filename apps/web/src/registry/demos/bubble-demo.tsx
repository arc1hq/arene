/* oxlint-disable jsx-a11y/prefer-tag-over-role */
import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "@ui/base/bubble"
import { VStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"

export default function BubbleDemo() {
  return (
    <VStack gap={8} xstyle={widths.sm}>
      <Bubble align="end">
        <BubbleContent>Morning. Is the build green yet?</BubbleContent>
      </Bubble>
      <BubbleGroup>
        <Bubble variant="secondary">
          <BubbleContent>Not yet. Two date tests still fail.</BubbleContent>
        </Bubble>
        <Bubble variant="secondary">
          <BubbleContent>
            Both fail on the year 1900. The leap year rule treats it as a leap year.
          </BubbleContent>
          <BubbleReactions role="img" aria-label="Reaction: thumbs up">
            <span>👍</span>
          </BubbleReactions>
        </Bubble>
      </BubbleGroup>
      <Bubble align="end">
        <BubbleContent>Divisible by 100 but not by 400, so no.</BubbleContent>
      </Bubble>
      <Bubble variant="secondary">
        <BubbleContent>
          Right. I added that case to the rule, and both tests pass now. The build is running.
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
