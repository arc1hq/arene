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
  { id: "user-1", role: "user", text: "What did the reviewers say about the draft?" },
  {
    id: "assistant-1",
    role: "assistant",
    text: "Both reviewers accept the main result. The first wants the proof of the second lemma written out in full instead of cited.\n\nThe second asks for a comparison with the earlier bound in section four.",
  },
  { id: "user-2", role: "user", text: "Which change takes the most work?" },
  {
    id: "assistant-2",
    role: "assistant",
    text: "The comparison. The earlier bound is stated with a different constant, so every table has to be recomputed before the two can be read side by side.",
  },
  { id: "user-3", role: "user", text: "Can we still send the revision this week?" },
  {
    id: "assistant-3",
    role: "assistant",
    text: "Yes, if the tables are done by Wednesday. The lemma proof is already in the appendix of the preprint and only needs to move into the main text.\n\nThe tables are the risk. Each one takes about an hour to recompute, and the two largest cases should be checked by hand against the earlier paper.\n\nI will open a branch for the revision and copy both reviews into the tracking issue, so every comment has an owner and a status.\n\nIf a recomputed value disagrees with the earlier bound by more than rounding, stop and flag it in the issue rather than adjusting the text around it.\n\nOnce the tables are in, I will draft the response letter: a short summary, then each comment quoted with the change it led to. The letter should also say why the lemma was cited before, since the first reviewer will ask.\n\nThe draft should be ready for Thursday's meeting. Reply here if you want anything else covered in it.",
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
