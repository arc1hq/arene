import * as stylex from "@stylexjs/stylex"
import { Separator } from "@ui/base/separator"
import { HStack, VStack } from "@ui/base/stack"
import { color, leading, text } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  root: { width: "100%", maxWidth: "24rem", fontSize: text.sm, lineHeight: leading.sm },
  value: { color: color.mutedForeground },
})

export default function SeparatorList() {
  return (
    <VStack gap={2} xstyle={styles.root}>
      <HStack render={<dl />} justify="between" align="center">
        <dt>Item 1</dt>
        <dd {...stylex.props(styles.value)}>Value 1</dd>
      </HStack>
      <Separator />
      <HStack render={<dl />} justify="between" align="center">
        <dt>Item 2</dt>
        <dd {...stylex.props(styles.value)}>Value 2</dd>
      </HStack>
      <Separator />
      <HStack render={<dl />} justify="between" align="center">
        <dt>Item 3</dt>
        <dd {...stylex.props(styles.value)}>Value 3</dd>
      </HStack>
    </VStack>
  )
}
