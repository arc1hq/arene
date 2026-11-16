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
  useMessageScrollerScrollable,
} from "@ui/base/message-scroller"
import { VStack } from "@ui/base/stack"
import { Text } from "@ui/base/text"
import { color, leading, space, text } from "@ui/theme/tokens.stylex"
import { widths } from "@ui/theme/widths"
import { ArrowCounterClockwiseIcon } from "@phosphor-icons/react/dist/csr/ArrowCounterClockwise"
import { ArrowUpIcon } from "@phosphor-icons/react/dist/csr/ArrowUp"

type ChatMessage = { id: string; role: "user" | "assistant"; text: string }

const script = [
  {
    prompt: "Write up the launch for the changelog.",
    reply:
      "Version 2.0 ships today. The headline is the new sync engine, which replaces polling with a single long-lived connection per workspace. Edits from other people now arrive in under a second, and the client no longer refetches whole documents when one field changes.\n\nOffline editing is the second half of the release. Changes made without a connection are queued locally, merged when the connection returns, and shown with a small marker until the server confirms them. Conflicts that cannot be merged open a side-by-side view instead of silently picking a winner.\n\nWe also removed the legacy export format. Workspaces that still use it were emailed last month, and the importer keeps reading it until the end of the year.\n\nThanks to everyone who tested the beta. Most of the bugs fixed in the last two weeks came from your reports.",
  },
  {
    prompt: "Now a shorter version for the in-app banner.",
    reply:
      "Sync is now instant and works offline. Edits from your team arrive in under a second, and anything you change without a connection is saved and merged when you are back online.\n\nThe legacy export format has been retired. Read the changelog for the details.",
  },
]

const styles = stylex.create({
  card: { height: "28rem" },
  body: { flexGrow: 1, minHeight: 0, paddingInline: 0 },
  footer: { columnGap: space.s3, alignItems: "flex-end" },
  prompt: {
    flexGrow: 1,
    minWidth: 0,
    fontSize: text.sm,
    lineHeight: leading.sm,
    color: color.mutedForeground,
  },
})

function useScriptedChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [turn, setTurn] = useState(0)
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
      count += 1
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
        timer.current = setTimeout(tick, 45)
      } else {
        setStreaming(false)
      }
    }

    timer.current = setTimeout(tick, 500)
  }

  function reset() {
    clearTimeout(timer.current)
    setMessages([])
    setTurn(0)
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

function FollowStatus({ streaming }: { streaming: boolean }) {
  const { end } = useMessageScrollerScrollable()
  const status = !streaming ? "Idle" : end ? "Paused. New text is arriving below." : "Following"
  return (
    <Text size="xs" tone="muted" aria-live="polite">
      {status}
    </Text>
  )
}

export default function MessageScrollerStreaming() {
  const { messages, next, streaming, send, reset } = useScriptedChat()

  return (
    <MessageScrollerProvider autoScroll>
      <Card xstyle={[widths.sm, styles.card]}>
        <CardHeader>
          <CardTitle>Streaming</CardTitle>
          <CardDescription>
            <FollowStatus streaming={streaming} />
          </CardDescription>
          <CardAction>
            <Button
              variant="outline"
              size="icon-sm"
              aria-label="Reset stream"
              disabled={streaming || messages.length === 0}
              onClick={reset}
            >
              <ArrowCounterClockwiseIcon />
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent xstyle={styles.body}>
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
        </CardContent>
        <CardFooter xstyle={styles.footer}>
          <p {...stylex.props(styles.prompt)}>
            {next ? next.prompt : "Nothing left to send. Reset the stream."}
          </p>
          <Button size="icon" aria-label="Send" disabled={!next || streaming} onClick={send}>
            <ArrowUpIcon />
          </Button>
        </CardFooter>
      </Card>
    </MessageScrollerProvider>
  )
}
