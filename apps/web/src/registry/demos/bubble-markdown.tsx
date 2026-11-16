import * as stylex from "@stylexjs/stylex"
import { Bubble, BubbleContent } from "@ui/base/bubble"
import { VStack } from "@ui/base/stack"
import { color, font, leading, radius, space, text } from "@ui/theme/tokens.stylex"
import { widths } from "@ui/theme/widths"

const styles = stylex.create({
  code: {
    paddingInline: space.s1,
    borderRadius: radius.sm,
    backgroundColor: color.muted,
    fontFamily: font.mono,
    fontSize: text.code,
    lineHeight: leading.sm,
  },
})

export default function BubbleMarkdown() {
  return (
    <VStack gap={8} xstyle={widths.sm}>
      <Bubble align="end" variant="secondary">
        <BubbleContent>
          What is a <strong>ghost</strong> bubble for?
        </BubbleContent>
      </Bubble>
      <Bubble variant="ghost">
        <BubbleContent>
          <VStack gap={3}>
            <p>
              A ghost bubble has no frame, which suits assistant text, <strong>rich content</strong>{" "}
              and anything else that reads better unboxed.
            </p>
            <p>
              It takes the full width of the container, and inline{" "}
              <code {...stylex.props(styles.code)}>code</code> sits in the text the way it would in
              a document.
            </p>
          </VStack>
        </BubbleContent>
      </Bubble>
    </VStack>
  )
}
