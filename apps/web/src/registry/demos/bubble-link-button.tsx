/* oxlint-disable jsx-a11y/anchor-has-content, jsx-a11y/control-has-associated-label */
import { Bubble, BubbleContent, BubbleGroup } from "@ui/base/bubble"
import { VStack } from "@ui/base/stack"
import { toast } from "@ui/base/toast"
import { widths } from "@ui/theme/widths"

const replies = [
  "I can't sign in",
  "I have a question about billing",
  "None of these. Contact support.",
]

export default function BubbleLinkButton() {
  return (
    <VStack gap={8} xstyle={widths.sm}>
      <Bubble variant="secondary">
        <BubbleContent>What do you need help with?</BubbleContent>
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
