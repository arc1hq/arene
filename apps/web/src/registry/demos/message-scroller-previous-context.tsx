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
import { Slider } from "@ui/base/slider"
import { color, font, leading, space, text } from "@ui/theme/tokens.stylex"
import { widths } from "@ui/theme/widths"
import { ArrowCounterClockwiseIcon } from "@phosphor-icons/react/dist/csr/ArrowCounterClockwise"
import { ArrowUpIcon } from "@phosphor-icons/react/dist/csr/ArrowUp"

type ChatMessage = { id: string; role: "user" | "assistant"; text: string }

const DEFAULT_PEEK = 64

const script = [
  {
    prompt: "What should the release notes lead with?",
    reply:
      "Lead with the sync engine. It is the change every user notices, because edits from teammates now arrive in under a second.\n\nOffline editing comes second. It matters most to the people who travel, and they will read past the first paragraph to find it.",
  },
  {
    prompt: "Should the export change go in the same post?",
    reply:
      "Yes, but at the end. The legacy format only affects a few workspaces, and they were emailed last month. A short paragraph with a link to the migration guide is enough.",
  },
  {
    prompt: "Who should sign it?",
    reply:
      "The engineering lead for sync. A name on the post makes the reliability claims easier to believe, and it gives readers someone to reply to.",
  },
]

const initialMessages: ChatMessage[] = script.slice(0, 1).flatMap((turn) => [
  { id: "user-0", role: "user" as const, text: turn.prompt },
  { id: "assistant-0", role: "assistant" as const, text: turn.reply },
])

const styles = stylex.create({
  card: { height: "34rem" },
  body: { flexGrow: 1, minHeight: 0, paddingInline: 0 },
  footer: { columnGap: space.s3 },
  slider: { flexGrow: 1 },
  value: {
    minWidth: "3rem",
    fontFamily: font.mono,
    fontSize: text.xs,
    lineHeight: leading.xs,
    fontVariantNumeric: "tabular-nums",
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

export default function MessageScrollerPreviousContext() {
  const [peek, setPeek] = useState(DEFAULT_PEEK)
  const { messages, next, streaming, send, reset } = useScriptedChat()

  return (
    <Card xstyle={[widths.sm, styles.card]}>
      <CardHeader>
        <CardTitle>Previous context</CardTitle>
        <CardDescription>Set the peek, then send the next turn.</CardDescription>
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
        <MessageScrollerProvider scrollMargin={16} scrollPreviousItemPeek={peek}>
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
        <Slider
          aria-label="Previous context peek"
          value={[peek]}
          min={0}
          max={160}
          step={8}
          disabled={streaming}
          onValueChange={(value) =>
            setPeek((Array.isArray(value) ? value[0] : value) ?? DEFAULT_PEEK)
          }
          xstyle={styles.slider}
        />
        <span {...stylex.props(styles.value)}>{peek}px</span>
        <Button size="icon" aria-label="Send" disabled={!next || streaming} onClick={send}>
          <ArrowUpIcon />
        </Button>
      </CardFooter>
    </Card>
  )
}
