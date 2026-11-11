import * as stylex from "@stylexjs/stylex"
import { Bubble, BubbleContent } from "@ui/base/bubble"
import { Message, MessageContent } from "@ui/base/message"
import { VStack } from "@ui/base/stack"
import { color, font, leading, radius, space, text } from "@ui/theme/tokens.stylex"
import { widths } from "@ui/theme/widths"

const styles = stylex.create({
  list: { paddingInlineStart: space.s5, listStyleType: "decimal" },
  code: {
    paddingInline: space.s1,
    borderRadius: radius.sm,
    backgroundColor: color.muted,
    fontFamily: font.mono,
    fontSize: text.code,
    lineHeight: leading.sm,
  },
})

export default function MessageMarkdown() {
  return (
    <VStack gap={8} xstyle={widths.sm}>
      <Message align="end">
        <MessageContent>
          <Bubble>
            <BubbleContent>How do I render markdown in a message?</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
      <Message>
        <MessageContent>
          <Bubble variant="ghost">
            <BubbleContent>
              <VStack gap={2}>
                <p>Here&apos;s how to render markdown in a message:</p>
                <ol {...stylex.props(styles.list)}>
                  <li>
                    Render assistant text through <strong>your markdown renderer</strong>.
                  </li>
                  <li>Keep user messages as plain text.</li>
                  <li>
                    Use a <code {...stylex.props(styles.code)}>ghost</code> bubble so the response
                    is unframed.
                  </li>
                </ol>
              </VStack>
            </BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </VStack>
  )
}
