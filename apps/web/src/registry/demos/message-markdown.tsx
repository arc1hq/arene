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
            <BubbleContent>Can a reply include formatting?</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
      <Message>
        <MessageContent>
          <Bubble variant="ghost">
            <BubbleContent>
              <VStack gap={2}>
                <p>Yes. Three things make it work:</p>
                <ol {...stylex.props(styles.list)}>
                  <li>
                    Pass assistant text through <strong>a Markdown renderer</strong>.
                  </li>
                  <li>Show user messages exactly as they were typed.</li>
                  <li>
                    Put the reply in a <code {...stylex.props(styles.code)}>ghost</code> bubble so
                    it has no frame.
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
