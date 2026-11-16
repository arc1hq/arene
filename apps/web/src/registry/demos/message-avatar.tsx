import { Avatar, AvatarFallback } from "@ui/base/avatar"
import { Bubble, BubbleContent, BubbleGroup } from "@ui/base/bubble"
import { Message, MessageAvatar, MessageContent } from "@ui/base/message"
import { VStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"

export default function MessageAvatarDemo() {
  return (
    <VStack gap={6} xstyle={widths.sm}>
      <Message>
        <MessageAvatar>
          <Avatar>
            <AvatarFallback>AT</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <Bubble variant="secondary">
            <BubbleContent>The nightly import stopped halfway through.</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
      <Message align="end">
        <MessageAvatar>
          <Avatar>
            <AvatarFallback>ME</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <Bubble>
            <BubbleContent>What does the log say?</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
      <Message>
        <MessageAvatar>
          <Avatar>
            <AvatarFallback>AT</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <BubbleGroup>
            <Bubble variant="secondary">
              <BubbleContent>This is the last entry before it stopped.</BubbleContent>
            </Bubble>
            <Bubble variant="secondary">
              <BubbleContent>
                The import ran out of memory on the largest file. The other files finished, so only
                that one needs to run again.
              </BubbleContent>
            </Bubble>
          </BubbleGroup>
        </MessageContent>
      </Message>
    </VStack>
  )
}
