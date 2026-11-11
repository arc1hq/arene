/* oxlint-disable jsx-a11y/anchor-has-content, jsx-a11y/control-has-associated-label */
import { Bubble, BubbleContent, BubbleGroup } from "@ui/base/bubble"
import { VStack } from "@ui/base/stack"
import { toast } from "@ui/base/toast"
import { widths } from "@ui/theme/widths"

const replies = [
  "I forgot my password",
  "I need help with my subscription",
  "Something else. Talk to a human.",
]

export default function BubbleLinkButton() {
  return (
    <VStack gap={8} xstyle={widths.sm}>
      <Bubble variant="secondary">
        <BubbleContent>How can I help you today?</BubbleContent>
      </Bubble>
      <BubbleGroup>
        {replies.map((reply) => (
          <Bubble key={reply} variant="outline" align="end">
            <BubbleContent
              render={<button type="button" onClick={() => toast.add({ title: reply })} />}
            >
              {reply}
            </BubbleContent>
          </Bubble>
        ))}
      </BubbleGroup>
      <Bubble variant="outline">
        <BubbleContent render={<a href="/docs/components/message" />}>
          Read about Message, which lays out a whole turn.
        </BubbleContent>
      </Bubble>
    </VStack>
  )
}
