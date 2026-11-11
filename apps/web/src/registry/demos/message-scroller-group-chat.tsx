import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { Bubble, BubbleContent, type BubbleVariant } from "@ui/base/bubble"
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
import { Marker, MarkerContent } from "@ui/base/marker"
import { Message, MessageContent, MessageHeader } from "@ui/base/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@ui/base/message-scroller"
import { widths } from "@ui/theme/widths"
import { ArrowCounterClockwiseIcon } from "@phosphor-icons/react/dist/csr/ArrowCounterClockwise"

type ChatItem =
  | { kind: "marker"; id: string; text: string }
  | { kind: "message"; id: string; sender: string; agent?: boolean; text: string }

const currentUser = "Grace"

const initialItems: ChatItem[] = [
  {
    kind: "message",
    id: "grace-1",
    sender: "Grace",
    text: "@atlas, can you pull yesterday's error rate for the export worker?",
  },
  {
    kind: "message",
    id: "atlas-1",
    sender: "Atlas",
    agent: true,
    text: "Errors peaked at 4.2% around 09:50 UTC and were back under 0.5% by 10:30. Most of them were retries on large CSV jobs. Marcus owns that worker, if you want a second opinion.",
  },
  {
    kind: "message",
    id: "grace-2",
    sender: "Grace",
    text: "Good idea. Adding him now.",
  },
]

const arrivals: ChatItem[] = [
  { kind: "marker", id: "marcus-joined", text: "Marcus joined the chat" },
  {
    kind: "message",
    id: "marcus-1",
    sender: "Marcus",
    text: "Those retries come from the shared policy we moved to on Tuesday. I'll lower the concurrency for large jobs and post the numbers here within the hour.",
  },
]

const actions = ["Add Marcus", "Send as Marcus"]

const styles = stylex.create({
  card: { height: "32rem" },
  body: { flexGrow: 1, minHeight: 0, paddingInline: 0 },
  send: { width: "100%" },
})

function bubbleVariant(item: Extract<ChatItem, { kind: "message" }>): BubbleVariant {
  if (item.sender === currentUser) return "secondary"
  return item.agent ? "ghost" : "outline"
}

function Row({ item }: { item: ChatItem }) {
  if (item.kind === "marker") {
    return (
      <MessageScrollerItem messageId={item.id} scrollAnchor>
        <Marker variant="separator">
          <MarkerContent>{item.text}</MarkerContent>
        </Marker>
      </MessageScrollerItem>
    )
  }

  const isCurrentUser = item.sender === currentUser
  return (
    <MessageScrollerItem messageId={item.id}>
      <Message align={isCurrentUser ? "end" : "start"}>
        <MessageContent>
          {!isCurrentUser && <MessageHeader>{item.sender}</MessageHeader>}
          <Bubble variant={bubbleVariant(item)}>
            <BubbleContent>{item.text}</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </MessageScrollerItem>
  )
}

export default function MessageScrollerGroupChat() {
  const [arrived, setArrived] = useState(0)
  const [thread, setThread] = useState(0)
  const items = [...initialItems, ...arrivals.slice(0, arrived)]
  const action = actions[arrived]

  function reset() {
    setArrived(0)
    setThread((current) => current + 1)
  }

  return (
    <Card xstyle={[widths.sm, styles.card]}>
      <CardHeader>
        <CardTitle>Group chat</CardTitle>
        <CardDescription>The join marker starts the next turn.</CardDescription>
        <CardAction>
          <Button
            variant="outline"
            size="icon-sm"
            aria-label="Reset conversation"
            disabled={arrived === 0}
            onClick={reset}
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
                {items.map((item) => (
                  <Row key={item.id} item={item} />
                ))}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        </MessageScrollerProvider>
      </CardContent>
      <CardFooter>
        <Button
          variant="secondary"
          disabled={!action}
          onClick={() => setArrived((current) => current + 1)}
          xstyle={styles.send}
        >
          {action ?? "Marcus replied"}
        </Button>
      </CardFooter>
    </Card>
  )
}
