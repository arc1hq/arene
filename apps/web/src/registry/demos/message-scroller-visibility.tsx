import * as stylex from "@stylexjs/stylex"
import { Bubble, BubbleContent } from "@ui/base/bubble"
import { Button } from "@ui/base/button"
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
  useMessageScroller,
  useMessageScrollerVisibility,
} from "@ui/base/message-scroller"
import { Text } from "@ui/base/text"
import { font, space } from "@ui/theme/tokens.stylex"
import { widths } from "@ui/theme/widths"

type ChatMessage = { id: string; role: "user" | "assistant"; text: string }

const pairs: [string, string][] = [
  [
    "How should we name the new plan?",
    "Something short that says who it is for. Team works better than Pro Plus, because it names the buyer instead of ranking the plan against the others.",
  ],
  [
    "What should it cost?",
    "Twelve dollars per seat per month, billed yearly, with a fifteen dollar monthly option. That keeps it under the per-seat price of the two closest competitors.",
  ],
  [
    "Which features belong in it?",
    "Shared workspaces, admin roles, audit history and priority support. Single sign-on stays in Enterprise, since it is the main reason larger companies upgrade.",
  ],
  [
    "How do we move existing customers?",
    "Grandfather current prices for a year and email every owner a month before the change, with a link that shows their new price.",
  ],
  [
    "When can it launch?",
    "The billing work is done. Pricing pages, the migration email and the help center articles need about two weeks.",
  ],
]

const messages: ChatMessage[] = pairs.flatMap(([prompt, reply], index) => [
  { id: `user-${index}`, role: "user" as const, text: prompt },
  { id: `assistant-${index}`, role: "assistant" as const, text: reply },
])

const prompts = messages.filter((message) => message.role === "user")

const styles = stylex.create({
  card: { height: "32rem" },
  body: { flexGrow: 1, minHeight: 0, paddingInline: 0 },
  footer: { justifyContent: "space-between", columnGap: space.s3 },
  outline: { display: "flex", columnGap: space.s1 },
  mono: { fontFamily: font.mono },
})

function CurrentTurn() {
  const { currentAnchorId } = useMessageScrollerVisibility()
  const index = prompts.findIndex((message) => message.id === currentAnchorId)
  return index === -1 ? "Scroll to read" : `Question ${index + 1} of ${prompts.length}`
}

function Outline() {
  const { scrollToMessage } = useMessageScroller()
  const { currentAnchorId, visibleMessageIds } = useMessageScrollerVisibility()
  return (
    <>
      <nav aria-label="Questions" {...stylex.props(styles.outline)}>
        {prompts.map((message, index) => {
          const current = message.id === currentAnchorId
          return (
            <Button
              key={message.id}
              variant={current ? "secondary" : "ghost"}
              size="icon-xs"
              aria-label={`${index + 1}. ${message.text}`}
              aria-current={current ? "location" : undefined}
              onClick={() => scrollToMessage(message.id, { behavior: "smooth" })}
            >
              {index + 1}
            </Button>
          )
        })}
      </nav>
      <Text size="xs" tone="muted" xstyle={styles.mono}>
        {visibleMessageIds.length} on screen
      </Text>
    </>
  )
}

export default function MessageScrollerVisibility() {
  return (
    <MessageScrollerProvider scrollMargin={12} defaultScrollPosition="start">
      <Card xstyle={[widths.sm, styles.card]}>
        <CardHeader>
          <CardTitle>Transcript outline</CardTitle>
          <CardDescription>
            <CurrentTurn />
          </CardDescription>
        </CardHeader>
        <CardContent xstyle={styles.body}>
          <MessageScroller>
            <MessageScrollerViewport>
              <MessageScrollerContent>
                {messages.map((message) => {
                  const isUser = message.role === "user"
                  return (
                    <MessageScrollerItem
                      key={message.id}
                      messageId={message.id}
                      scrollAnchor={isUser}
                    >
                      <Message align={isUser ? "end" : "start"}>
                        <MessageContent>
                          <Bubble variant={isUser ? "secondary" : "ghost"}>
                            <BubbleContent>{message.text}</BubbleContent>
                          </Bubble>
                        </MessageContent>
                      </Message>
                    </MessageScrollerItem>
                  )
                })}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        </CardContent>
        <CardFooter xstyle={styles.footer}>
          <Outline />
        </CardFooter>
      </Card>
    </MessageScrollerProvider>
  )
}
