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
            <AvatarFallback>RK</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <Bubble variant="secondary">
            <BubbleContent>The build failed during dependency installation.</BubbleContent>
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
            <BubbleContent>Can you share the exact error?</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
      <Message>
        <MessageAvatar>
          <Avatar>
            <AvatarFallback>RK</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <BubbleGroup>
            <Bubble variant="secondary">
              <BubbleContent>Here&apos;s the error from the logs.</BubbleContent>
            </Bubble>
            <Bubble variant="secondary">
              <BubbleContent>
                Something went wrong with the build. The libraries are not installed correctly. Try
                running the build again.
              </BubbleContent>
            </Bubble>
          </BubbleGroup>
        </MessageContent>
      </Message>
    </VStack>
  )
}
