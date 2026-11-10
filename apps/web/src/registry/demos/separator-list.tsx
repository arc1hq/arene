import * as stylex from "@stylexjs/stylex"
import { Separator } from "@ui/base/separator"
import { HStack, VStack } from "@ui/base/stack"
import { Text } from "@ui/base/text"
import { leading, text, width } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  root: { width: "100%", maxWidth: width.sm, fontSize: text.sm, lineHeight: leading.sm },
})

export default function SeparatorList() {
  return (
    <VStack gap={2} xstyle={styles.root}>
      <HStack render={<dl />} justify="between" align="center">
        <dt>Item 1</dt>
        <Text render={<dd />} tone="muted">
          Value 1
        </Text>
      </HStack>
      <Separator />
      <HStack render={<dl />} justify="between" align="center">
        <dt>Item 2</dt>
        <Text render={<dd />} tone="muted">
          Value 2
        </Text>
      </HStack>
      <Separator />
      <HStack render={<dl />} justify="between" align="center">
        <dt>Item 3</dt>
        <Text render={<dd />} tone="muted">
          Value 3
        </Text>
      </HStack>
    </VStack>
  )
}
