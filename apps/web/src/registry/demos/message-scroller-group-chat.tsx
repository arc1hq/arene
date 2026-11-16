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
    text: "@atlas, how long did last night's simulation run take?",
  },
  {
    kind: "message",
    id: "atlas-1",
    sender: "Atlas",
    agent: true,
    text: "It finished in 6 h 12 min, about 40 minutes slower than last week. Most of the extra time went into mesh refinement. Emmy wrote that step, if you want a second opinion.",
  },
  {
    kind: "message",
    id: "grace-2",
    sender: "Grace",
    text: "Good idea. Adding her now.",
  },
]

const arrivals: ChatItem[] = [
  { kind: "marker", id: "emmy-joined", text: "Emmy joined the chat" },
  {
    kind: "message",
    id: "emmy-1",
    sender: "Emmy",
    text: "The refinement threshold changed on Monday, so the mesh has more cells near the boundary. I'll rerun it with the old threshold and post both timings here within the hour.",
  },
]

const actions = ["Add Emmy", "Send as Emmy"]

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
          {action ?? "Emmy replied"}
        </Button>
      </CardFooter>
    </Card>
  )
}
