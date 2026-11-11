import * as stylex from "@stylexjs/stylex"
import { Bubble, BubbleContent } from "@ui/base/bubble"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@ui/base/card"
import { Message, MessageContent } from "@ui/base/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
  useMessageScrollerScrollable,
  type MessageScrollerScrollable,
} from "@ui/base/message-scroller"
import { Text } from "@ui/base/text"
import { widths } from "@ui/theme/widths"

type ChatMessage = { id: string; role: "user" | "assistant"; text: string }

const messages: ChatMessage[] = Array.from({ length: 6 }, (_, index) => [
  { id: `user-${index}`, role: "user" as const, text: `Check step ${index + 1} of the migration.` },
  {
    id: `assistant-${index}`,
    role: "assistant" as const,
    text: `Step ${index + 1} is done. The rows it touched are verified, and the next step can start whenever you are ready.`,
  },
]).flat()

const styles = stylex.create({
  card: { height: "28rem" },
  body: { flexGrow: 1, minHeight: 0, paddingInline: 0 },
})

function describe({ start, end }: MessageScrollerScrollable) {
  if (start && end) return "Earlier messages above, later ones below."
  if (end) return "At the first message. Scroll down for the rest."
  if (start) return "At the latest message. Scroll up for earlier ones."
  return "Every message fits."
}

function ScrollStatus() {
  const scrollable = useMessageScrollerScrollable()
  return <Text tone="muted">{describe(scrollable)}</Text>
}

export default function MessageScrollerScrollableDemo() {
  return (
    <MessageScrollerProvider defaultScrollPosition="start">
      <Card xstyle={[widths.sm, styles.card]}>
        <CardHeader>
          <CardTitle>Scroll state</CardTitle>
          <CardDescription>Scroll the transcript to update the footer.</CardDescription>
        </CardHeader>
        <CardContent xstyle={styles.body}>
          <MessageScroller>
            <MessageScrollerViewport>
              <MessageScrollerContent>
                {messages.map((message) => {
                  const isUser = message.role === "user"
                  return (
                    <MessageScrollerItem
                      key={message.id}
                      messageId={message.id}
                      scrollAnchor={isUser}
                    >
                      <Message align={isUser ? "end" : "start"}>
                        <MessageContent>
                          <Bubble variant={isUser ? "secondary" : "ghost"}>
                            <BubbleContent>{message.text}</BubbleContent>
                          </Bubble>
                        </MessageContent>
                      </Message>
                    </MessageScrollerItem>
                  )
                })}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        </CardContent>
        <CardFooter>
          <ScrollStatus />
        </CardFooter>
      </Card>
    </MessageScrollerProvider>
  )
}
