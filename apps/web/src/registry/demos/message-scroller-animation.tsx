import { useEffect, useRef, useState } from "react"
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
import { Text } from "@ui/base/text"
import { duration, ease, space } from "@ui/theme/tokens.stylex"
import { widths } from "@ui/theme/widths"
import { ArrowCounterClockwiseIcon } from "@phosphor-icons/react/dist/csr/ArrowCounterClockwise"
import { ArrowUpIcon } from "@phosphor-icons/react/dist/csr/ArrowUp"

type ChatMessage = { id: string; role: "user" | "assistant"; text: string }

const script = [
  {
    prompt: "Can my message animate in while the scroller keeps its place?",
    reply:
      "Yes. Animate transform and opacity on the message inside the row, and leave the row itself alone. The scroller measures the row, so its position stays exact while the bubble moves.",
  },
  {
    prompt: "Why not animate the row?",
    reply:
      "A transform moves the box the scroller measures. Measured mid-slide, the row would be placed by where it was at that moment rather than where it comes to rest.",
  },
  {
    prompt: "And for people who turn animation off?",
    reply:
      "The entrance drops to zero seconds under prefers-reduced-motion. The message appears in place, and scrolling behaves exactly the same.",
  },
]

const initialMessages: ChatMessage[] = script.slice(0, 1).flatMap((turn) => [
  { id: "user-0", role: "user" as const, text: turn.prompt },
  { id: "assistant-0", role: "assistant" as const, text: turn.reply },
])

const initialIds = new Set(initialMessages.map((message) => message.id))

const rise = stylex.keyframes({
  from: { opacity: 0, transform: `translateY(${space.s6})` },
  to: { opacity: 1, transform: "none" },
})

const styles = stylex.create({
  card: { height: "32rem" },
  body: { flexGrow: 1, minHeight: 0, paddingInline: 0 },
  footer: { columnGap: space.s3 },
  prompt: { flexGrow: 1, minWidth: 0 },
  enter: {
    animationName: rise,
    animationDuration: {
      default: duration.panel,
      "@media (prefers-reduced-motion: reduce)": "0s",
    },
    animationTimingFunction: ease.decelerate,
  },
})

function useScriptedChat() {
  const [messages, setMessages] = useState(initialMessages)
  const [turn, setTurn] = useState(1)
  const [streaming, setStreaming] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  function send() {
    const next = script[turn]
    if (!next || streaming) return
    const replyId = `assistant-${turn}`
    const words = next.reply.split(/(?=\s)/)
    let count = 0

    setMessages((current) => [...current, { id: `user-${turn}`, role: "user", text: next.prompt }])
    setTurn(turn + 1)
    setStreaming(true)

    const tick = () => {
      count += 2
      const reply: ChatMessage = {
        id: replyId,
        role: "assistant",
        text: words.slice(0, count).join(""),
      }
      setMessages((current) =>
        current.some((message) => message.id === replyId)
          ? current.map((message) => (message.id === replyId ? reply : message))
          : [...current, reply],
      )
      if (count < words.length) {
        timer.current = setTimeout(tick, 40)
      } else {
        setStreaming(false)
      }
    }

    timer.current = setTimeout(tick, 600)
  }

  function reset() {
    clearTimeout(timer.current)
    setMessages(initialMessages)
    setTurn(1)
    setStreaming(false)
  }

  return { messages, next: script[turn], streaming, send, reset }
}

function Turn({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user"
  return (
    <MessageScrollerItem messageId={message.id} scrollAnchor={isUser}>
      <Message
        align={isUser ? "end" : "start"}
        xstyle={isUser && !initialIds.has(message.id) && styles.enter}
      >
        <MessageContent>
          <Bubble variant={isUser ? "secondary" : "ghost"}>
            <BubbleContent>{message.text}</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </MessageScrollerItem>
  )
}

export default function MessageScrollerAnimation() {
  const { messages, next, streaming, send, reset } = useScriptedChat()

  return (
    <Card xstyle={[widths.sm, styles.card]}>
      <CardHeader>
        <CardTitle>Entrance</CardTitle>
        <CardDescription>Sent messages rise in from the bottom edge.</CardDescription>
        <CardAction>
          <Button
            variant="outline"
            size="icon-sm"
            aria-label="Reset conversation"
            disabled={streaming || messages.length === initialMessages.length}
            onClick={reset}
          >
            <ArrowCounterClockwiseIcon />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent xstyle={styles.body}>
        <MessageScrollerProvider>
          <MessageScroller>
            <MessageScrollerViewport>
              <MessageScrollerContent aria-busy={streaming}>
                {messages.map((message) => (
                  <Turn key={message.id} message={message} />
                ))}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        </MessageScrollerProvider>
      </CardContent>
      <CardFooter xstyle={styles.footer}>
        <Text render={<p />} tone="muted" xstyle={styles.prompt}>
          {next ? next.prompt : "Nothing left to send. Reset the conversation."}
        </Text>
        <Button size="icon" aria-label="Send" disabled={!next || streaming} onClick={send}>
          <ArrowUpIcon />
        </Button>
      </CardFooter>
    </Card>
  )
}
