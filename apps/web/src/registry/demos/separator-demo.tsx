import * as stylex from "@stylexjs/stylex"
import { Separator } from "@ui/base/separator"
import { VStack } from "@ui/base/stack"
import { Text } from "@ui/base/text"
import { leading, text, width } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  root: { width: "100%", maxWidth: width.sm, fontSize: text.sm, lineHeight: leading.sm },
  title: { fontWeight: 500, lineHeight: 1 },
})

export default function SeparatorDemo() {
  return (
    <VStack gap={4} xstyle={styles.root}>
      <VStack gap={1.5}>
        <div {...stylex.props(styles.title)}>carbon</div>
        <Text render={<div />} tone="muted">
          An opinionated React design system
        </Text>
      </VStack>
      <Separator />
      <div>Components on Base UI and StyleX, distributed by copy and paste.</div>
    </VStack>
  )
}
