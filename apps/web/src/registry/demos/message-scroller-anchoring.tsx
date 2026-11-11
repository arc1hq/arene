import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { Bubble, BubbleContent } from "@ui/base/bubble"
import { Button } from "@ui/base/button"
import {
  Card,
  CardAction,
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
} from "@ui/base/message-scroller"
import { ToggleGroup, ToggleGroupItem } from "@ui/base/toggle-group"
import { widths } from "@ui/theme/widths"
import { ArrowCounterClockwiseIcon } from "@phosphor-icons/react/dist/csr/ArrowCounterClockwise"
import { ArrowUpIcon } from "@phosphor-icons/react/dist/csr/ArrowUp"

type Role = "user" | "assistant"

type ChatMessage = { id: string; role: Role; text: string }

const OPENING_COUNT = 2

const script: ChatMessage[] = [
  {
    id: "user-1",
    role: "user",
    text: "Where does a new turn land when I send a message?",
  },
  {
    id: "assistant-1",
    role: "assistant",
    text: "Wherever the anchored row is. With User selected, your message settles near the top of the view and this reply fills the space under it.",
  },
  {
    id: "user-2",
    role: "user",
    text: "What changes when the assistant's reply is the anchor?",
  },
  {
    id: "assistant-2",
    role: "assistant",
    text: "Your message is added without moving the view. The reply is what settles near the top, with the end of your question still visible above it. That suits a product where the answer is what people come back to read.",
  },
  {
    id: "user-3",
    role: "user",
    text: "Does the anchor have to be a message at all?",
  },
  {
    id: "assistant-3",
    role: "assistant",
    text: "No. Any row can take scrollAnchor: a date marker, a join event, a handoff to a person. The scroller only needs to know which row starts the turn.",
  },
]

const styles = stylex.create({
  card: { height: "32rem" },
  body: { flexGrow: 1, minHeight: 0, paddingInline: 0 },
  footer: { justifyContent: "space-between" },
})

function Turn({ message, anchor }: { message: ChatMessage; anchor: boolean }) {
  const isUser = message.role === "user"
  return (
    <MessageScrollerItem messageId={message.id} scrollAnchor={anchor}>
      <Message align={isUser ? "end" : "start"}>
        <MessageContent>
          <Bubble variant={isUser ? "secondary" : "ghost"}>
            <BubbleContent>{message.text}</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </MessageScrollerItem>
  )
}

export default function MessageScrollerAnchoring() {
  const [anchorRole, setAnchorRole] = useState<Role>("user")
  const [count, setCount] = useState(OPENING_COUNT)
  const [thread, setThread] = useState(0)
  const next = script[count]

  function restart(role: Role) {
    setAnchorRole(role)
    setCount(OPENING_COUNT)
    setThread((current) => current + 1)
  }

  return (
    <Card xstyle={[widths.sm, styles.card]}>
      <CardHeader>
        <CardTitle>Anchoring</CardTitle>
        <CardDescription>Choose the role that starts a turn, then send.</CardDescription>
        <CardAction>
          <Button
            variant="outline"
            size="icon-sm"
            aria-label="Reset conversation"
            disabled={count === OPENING_COUNT}
            onClick={() => restart(anchorRole)}
          >
            <ArrowCounterClockwiseIcon />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent xstyle={styles.body}>
        <MessageScrollerProvider key={thread}>
          <MessageScroller>
            <MessageScrollerViewport>
              <MessageScrollerContent>
                {script.slice(0, count).map((message) => (
                  <Turn key={message.id} message={message} anchor={message.role === anchorRole} />
                ))}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        </MessageScrollerProvider>
      </CardContent>
      <CardFooter xstyle={styles.footer}>
        <ToggleGroup
          aria-label="Anchor role"
          size="sm"
          spacing={0}
          value={[anchorRole]}
          onValueChange={([role]) => role && restart(role)}
        >
          <ToggleGroupItem value="user">User</ToggleGroupItem>
          <ToggleGroupItem value="assistant">Assistant</ToggleGroupItem>
        </ToggleGroup>
        <Button
          size="icon"
          aria-label="Send next message"
          disabled={!next}
          onClick={() => setCount(count + 1)}
        >
          <ArrowUpIcon />
        </Button>
      </CardFooter>
    </Card>
  )
}
