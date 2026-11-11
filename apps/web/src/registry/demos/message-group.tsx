import { Avatar, AvatarFallback } from "@ui/base/avatar"
import { Bubble, BubbleContent } from "@ui/base/bubble"
import { Message, MessageAvatar, MessageContent, MessageGroup } from "@ui/base/message"
import { widths } from "@ui/theme/widths"

export default function MessageGroupDemo() {
  return (
    <MessageGroup xstyle={widths.sm}>
      <Message>
        <MessageAvatar />
        <MessageContent>
          <Bubble variant="secondary">
            <BubbleContent>I checked the registry addresses.</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
      <Message>
        <MessageAvatar>
          <Avatar>
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <Bubble variant="secondary">
            <BubbleContent>
              The component and example JSON now live under the UI registry.
            </BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </MessageGroup>
  )
}
