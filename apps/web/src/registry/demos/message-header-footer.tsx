import { Bubble, BubbleContent } from "@ui/base/bubble"
import { Message, MessageContent, MessageFooter, MessageHeader } from "@ui/base/message"
import { Text } from "@ui/base/text"
import { VStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"

export default function MessageHeaderFooter() {
  return (
    <VStack gap={8} xstyle={widths.sm}>
      <Message>
        <MessageHeader>Olivia</MessageHeader>
        <MessageContent>
          <Bubble variant="secondary">
            <BubbleContent>I already checked the logs.</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
      <Message align="end">
        <MessageContent>
          <Bubble>
            <BubbleContent>
              Send the report to the team. Ping Olivia if you need help.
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
