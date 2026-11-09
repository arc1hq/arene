import * as stylex from "@stylexjs/stylex"
import { ScrollArea } from "@ui/base/scroll-area"
import { VStack } from "@ui/base/stack"
import { leading, radius, space, text } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  area: {
    height: "18rem",
    width: "12rem",
    borderRadius: radius.md,
    borderWidth: 1,
    borderStyle: "solid",
  },
  heading: { fontSize: text.sm, lineHeight: leading.sm, fontWeight: 500 },
  tag: {
    paddingBlockEnd: space.s2,
    borderBlockEndWidth: 1,
    borderBlockEndStyle: "solid",
    fontSize: text.sm,
    lineHeight: leading.sm,
  },
})

const tags = Array.from({ length: 50 }).map((_, i, a) => `v1.2.0-beta.${a.length - i}`)

export default function ScrollAreaDemo() {
  return (
    <ScrollArea xstyle={styles.area}>
      <VStack padding={4} gap={4}>
        <h4 {...stylex.props(styles.heading)}>Tags</h4>
        <VStack gap={2}>
          {tags.map((tag) => (
            <div key={tag} {...stylex.props(styles.tag)}>
              {tag}
            </div>
          ))}
        </VStack>
      </VStack>
    </ScrollArea>
  )
}
