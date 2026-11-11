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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@ui/base/dropdown-menu"
import { Message, MessageContent } from "@ui/base/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
  useMessageScroller,
} from "@ui/base/message-scroller"
import { space } from "@ui/theme/tokens.stylex"
import { widths } from "@ui/theme/widths"
import { CaretDownIcon } from "@phosphor-icons/react/dist/csr/CaretDown"

type ChatMessage = { id: string; role: "user" | "assistant"; text: string }

const pairs: [string, string][] = [
  [
    "How should we name the new plan?",
    "Something short that says who it is for. Team works better than Pro Plus.",
  ],
  [
    "What should it cost?",
    "Twelve dollars per seat per month, billed yearly, with a fifteen dollar monthly option.",
  ],
  [
    "Which features belong in it?",
    "Shared workspaces, admin roles, audit history and priority support.",
  ],
  [
    "How do we move existing customers?",
    "Grandfather current prices for a year and email every owner a month before the change.",
  ],
  [
    "When can it launch?",
    "The billing work is done. Pricing pages and the email need about two weeks.",
  ],
  [
    "Who signs off?",
    "Finance on the price, legal on the terms, and the product lead on the feature list.",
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
  menu: { width: "16rem" },
  footer: { columnGap: space.s2 },
})

function JumpMenu() {
  const { scrollToMessage } = useMessageScroller()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" size="sm" iconPosition="end" />}>
        Jump to
        <CaretDownIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" xstyle={styles.menu}>
        <DropdownMenuGroup>
          <DropdownMenuLabel>Questions</DropdownMenuLabel>
          {prompts.map((message) => (
            <DropdownMenuItem
              key={message.id}
              onClick={() => scrollToMessage(message.id, { behavior: "smooth" })}
            >
              {message.text}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function EdgeCommands() {
  const { scrollToStart, scrollToEnd } = useMessageScroller()
  return (
    <>
      <Button variant="outline" size="sm" onClick={() => scrollToStart({ behavior: "smooth" })}>
        First message
      </Button>
      <Button variant="outline" size="sm" onClick={() => scrollToEnd({ behavior: "smooth" })}>
        Latest
      </Button>
    </>
  )
}

export default function MessageScrollerCommands() {
  return (
    <MessageScrollerProvider>
      <Card xstyle={[widths.sm, styles.card]}>
        <CardHeader>
          <CardTitle>Commands</CardTitle>
          <CardDescription>Drive the transcript from outside it.</CardDescription>
          <CardAction>
            <JumpMenu />
          </CardAction>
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
          <EdgeCommands />
        </CardFooter>
      </Card>
    </MessageScrollerProvider>
  )
}
