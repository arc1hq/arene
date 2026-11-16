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
import { VStack } from "@ui/base/stack"
import { color, leading, space, text } from "@ui/theme/tokens.stylex"
import { widths } from "@ui/theme/widths"
import { ArrowCounterClockwiseIcon } from "@phosphor-icons/react/dist/csr/ArrowCounterClockwise"
import { ArrowUpIcon } from "@phosphor-icons/react/dist/csr/ArrowUp"

type ChatMessage = { id: string; role: "user" | "assistant"; text: string }

const script = [
  {
    prompt:
      "The transcript keeps shifting while a reply streams in. What should own the scroll position?",
    reply:
      "Wrap the list in MessageScroller. It owns the scroll position, so the rows you render stay presentational.\n\nMark the user's message with scrollAnchor. When a new turn arrives, the scroller settles that message near the top and lets the reply grow into the space below it.",
  },
  {
    prompt: "What happens if I scroll up while a reply is still arriving?",
    reply:
      "Then nothing moves. A wheel, a touch drag, a scroll key or the scrollbar all release the view, and new text keeps arriving out of sight.\n\nThe button at the bottom appears once there is something below. Pressing it brings the reader back to the latest message.",
  },
  {
    prompt: "Does the previous turn disappear when the new one anchors?",
    reply:
      "No. A slice of the turn above stays in view, 64 pixels by default, so the new question reads as part of the same thread rather than a fresh page.",
  },
  {
    prompt: "How does a screen reader hear the new messages?",
    reply:
      'The content is a log with aria-relevant="additions", so new rows are announced and token-by-token edits are not. The viewport is a labelled region you can focus and scroll with the keyboard.',
  },
]

const initialMessages: ChatMessage[] = script.slice(0, 1).flatMap((turn) => [
  { id: "user-0", role: "user" as const, text: turn.prompt },
  { id: "assistant-0", role: "assistant" as const, text: turn.reply },
])

const styles = stylex.create({
  card: { height: "34rem" },
  body: { flexGrow: 1, minHeight: 0, paddingInline: 0 },
  footer: { columnGap: space.s3, alignItems: "flex-end" },
  prompt: {
    flexGrow: 1,
    minWidth: 0,
    minHeight: `calc(2 * ${leading.sm} * ${text.sm})`,
    fontSize: text.sm,
    lineHeight: leading.sm,
    color: color.mutedForeground,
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

    timer.current = setTimeout(tick, 500)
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
      <Message align={isUser ? "end" : "start"}>
        <MessageContent>
          <Bubble variant={isUser ? "secondary" : "ghost"}>
            <BubbleContent>
              {isUser ? (
                message.text
              ) : (
                <VStack gap={3}>
                  {message.text.split("\n\n").map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </VStack>
              )}
            </BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </MessageScrollerItem>
  )
}

export default function MessageScrollerDemo() {
  const { messages, next, streaming, send, reset } = useScriptedChat()

  return (
    <Card xstyle={[widths.sm, styles.card]}>
      <CardHeader>
        <CardTitle>New chat</CardTitle>
        <CardDescription>Press send to stream the next turn.</CardDescription>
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
        <p {...stylex.props(styles.prompt)}>
          {next ? next.prompt : "Nothing left to send. Reset the conversation."}
        </p>
        <Button size="icon" aria-label="Send" disabled={!next || streaming} onClick={send}>
          <ArrowUpIcon />
        </Button>
      </CardFooter>
    </Card>
  )
}
