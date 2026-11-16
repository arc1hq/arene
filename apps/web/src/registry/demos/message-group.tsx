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
            <BubbleContent>I reran the benchmark on both machines.</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
      <Message>
        <MessageAvatar>
          <Avatar>
            <AvatarFallback>AL</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <Bubble variant="secondary">
            <BubbleContent>
              The numbers agree within two percent, so the speedup holds.
            </BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </MessageGroup>
  )
}
