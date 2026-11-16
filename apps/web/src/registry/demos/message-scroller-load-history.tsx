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
import { Marker, MarkerContent } from "@ui/base/marker"
import { Message, MessageContent } from "@ui/base/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@ui/base/message-scroller"
import { Spinner } from "@ui/base/spinner"
import { widths } from "@ui/theme/widths"
import { ArrowCounterClockwiseIcon } from "@phosphor-icons/react/dist/csr/ArrowCounterClockwise"

type ChatMessage = { id: string; role: "user" | "assistant"; text: string }

const PAGE_SIZE = 4

const pairs: [string, string][] = [
  [
    "What did the overnight benchmark find?",
    "The matrix solver is 18% slower on the largest inputs. Small inputs did not change.",
  ],
  [
    "Did any results change?",
    "No. Every output matched the reference values to the last stored digit, on all three machines.",
  ],
  [
    "Which commit caused the slowdown?",
    "The one that moved the solver to double-precision accumulators.",
  ],
  [
    "Why would that cost 18%?",
    "The wider values no longer fit in cache for the largest matrices, so each pass reads more memory.",
  ],
  [
    "Should we revert it?",
    "Not yet. The precision fix closed two open bug reports, so it is worth keeping.",
  ],
  [
    "Try blocking the loop so each tile fits in cache.",
    "I will rerun the benchmark with 64-row tiles and post the numbers here.",
  ],
]

const history: ChatMessage[] = pairs.flatMap(([prompt, reply], index) => [
  { id: `user-${index}`, role: "user" as const, text: prompt },
  { id: `assistant-${index}`, role: "assistant" as const, text: reply },
])

const styles = stylex.create({
  card: { height: "30rem" },
  body: { flexGrow: 1, minHeight: 0, paddingInline: 0 },
  load: { width: "100%" },
})

function Turn({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user"
  return (
    <MessageScrollerItem messageId={message.id}>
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

export default function MessageScrollerLoadHistory() {
  const [count, setCount] = useState(PAGE_SIZE)
  const [loading, setLoading] = useState(false)
  const [thread, setThread] = useState(0)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const hasMore = count < history.length

  useEffect(() => () => clearTimeout(timer.current), [])

  function loadEarlier() {
    setLoading(true)
    timer.current = setTimeout(() => {
      setCount((current) => Math.min(current + PAGE_SIZE, history.length))
      setLoading(false)
    }, 800)
  }

  function reset() {
    clearTimeout(timer.current)
    setCount(PAGE_SIZE)
    setLoading(false)
    setThread((current) => current + 1)
  }

  return (
    <Card xstyle={[widths.sm, styles.card]}>
      <CardHeader>
        <CardTitle>Load history</CardTitle>
        <CardDescription>Earlier messages load above without moving you.</CardDescription>
        <CardAction>
          <Button
            variant="outline"
            size="icon-sm"
            aria-label="Reset history"
            disabled={loading || count === PAGE_SIZE}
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
                {!hasMore && (
                  <MessageScrollerItem>
                    <Marker variant="separator">
                      <MarkerContent>Start of conversation</MarkerContent>
                    </Marker>
                  </MessageScrollerItem>
                )}
                {history.slice(-count).map((message) => (
                  <Turn key={message.id} message={message} />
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
          iconPosition={loading ? "start" : undefined}
          disabled={loading || !hasMore}
          onClick={loadEarlier}
          xstyle={styles.load}
        >
          {loading && <Spinner aria-hidden="true" />}
          {loading ? "Loading" : hasMore ? "Load earlier messages" : "History loaded"}
        </Button>
      </CardFooter>
    </Card>
  )
}
