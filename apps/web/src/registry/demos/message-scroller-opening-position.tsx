import { useEffect, useState } from "react"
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
  type MessageScrollerDefaultScrollPosition,
} from "@ui/base/message-scroller"
import { VStack } from "@ui/base/stack"
import { Tabs, TabsList, TabsTrigger } from "@ui/base/tabs"
import { widths } from "@ui/theme/widths"

type ChatMessage = { id: string; role: "user" | "assistant"; text: string }

const positions: { value: MessageScrollerDefaultScrollPosition; label: string }[] = [
  { value: "start", label: "Start" },
  { value: "last-anchor", label: "Last anchor" },
  { value: "end", label: "End" },
]

const transcript: ChatMessage[] = [
  { id: "user-1", role: "user", text: "Can you summarize the incident channel?" },
  {
    id: "assistant-1",
    role: "assistant",
    text: "The export queue started backing up around 09:42 UTC and crossed the warning threshold ten minutes later.\n\nNo checkout paths were affected. Exports for large workspaces ran about twelve minutes behind.",
  },
  { id: "user-2", role: "user", text: "What changed in the last deploy?" },
  {
    id: "assistant-2",
    role: "assistant",
    text: "Only the export worker. Large CSV jobs moved onto the shared retry policy, so each failed attempt held a worker slot for longer than before.",
  },
  { id: "user-3", role: "user", text: "Do we need to roll back?" },
  {
    id: "assistant-3",
    role: "assistant",
    text: "Not yet. Queue depth has been falling since retry concurrency was reduced, and the oldest pending job is now under five minutes old.\n\nKeep the rollback ready if the queue climbs again. The worker image from Tuesday is tagged and the runbook is linked in the channel topic.\n\nI will post an update every fifteen minutes until the queue is empty, and close the incident once two batch windows pass without a delayed export.\n\nIf support sees reports of missing downloads before then, page the on-call engineer directly rather than waiting for the next update.\n\nOnce it closes, I will draft the review: the timeline, why the retry policy change was not caught in staging, and two follow-ups. The first is a queue depth alert that fires before the warning threshold. The second is a load test for large exports, run before any change to the worker.\n\nThe review should be ready for Thursday's meeting. Reply here if you want anything else covered in it.",
  },
]

const styles = stylex.create({
  card: { height: "34rem" },
  body: { flexGrow: 1, minHeight: 0, paddingInline: 0 },
  tabs: { width: "100%" },
  list: { width: "100%" },
})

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

function SavedThread() {
  const [messages, setMessages] = useState<ChatMessage[]>([])

  useEffect(() => {
    const timer = setTimeout(() => setMessages(transcript), 400)
    return () => clearTimeout(timer)
  }, [])

  return (
    <MessageScroller>
      <MessageScrollerViewport>
        <MessageScrollerContent>
          {messages.map((message) => (
            <Turn key={message.id} message={message} />
          ))}
        </MessageScrollerContent>
      </MessageScrollerViewport>
      <MessageScrollerButton direction="start" />
      <MessageScrollerButton />
    </MessageScroller>
  )
}

export default function MessageScrollerOpeningPosition() {
  const [position, setPosition] = useState<MessageScrollerDefaultScrollPosition>("last-anchor")

  return (
    <Card xstyle={[widths.sm, styles.card]}>
      <CardHeader>
        <CardTitle>Opening position</CardTitle>
        <CardDescription>Choose where a saved thread opens.</CardDescription>
      </CardHeader>
      <CardContent xstyle={styles.body}>
        <MessageScrollerProvider key={position} defaultScrollPosition={position}>
          <SavedThread />
        </MessageScrollerProvider>
      </CardContent>
      <CardFooter>
        <Tabs
          value={position}
          onValueChange={(value: MessageScrollerDefaultScrollPosition) => setPosition(value)}
          xstyle={styles.tabs}
        >
          <TabsList xstyle={styles.list}>
            {positions.map((option) => (
              <TabsTrigger key={option.value} value={option.value}>
                {option.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </CardFooter>
    </Card>
  )
}
