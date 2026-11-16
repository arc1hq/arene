import { Bubble, BubbleContent } from "@ui/base/bubble"
import { Message, MessageContent, MessageFooter, MessageHeader } from "@ui/base/message"
import { Text } from "@ui/base/text"
import { VStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"

export default function MessageHeaderFooter() {
  return (
    <VStack gap={8} xstyle={widths.sm}>
      <Message>
        <MessageHeader>Ada</MessageHeader>
        <MessageContent>
          <Bubble variant="secondary">
            <BubbleContent>I already compared the two datasets.</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
      <Message align="end">
        <MessageContent>
          <Bubble>
            <BubbleContent>
              Send the summary to the team. Ask Ada if anything looks off.
            </BubbleContent>
          </Bubble>
        </MessageContent>
        <MessageFooter>
          Read <Text weight="normal">Yesterday</Text>
        </MessageFooter>
      </Message>
    </VStack>
  )
}
