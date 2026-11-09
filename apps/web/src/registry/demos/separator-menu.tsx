import * as stylex from "@stylexjs/stylex"
import { Separator } from "@ui/base/separator"
import { HStack, VStack } from "@ui/base/stack"
import { color, leading, text } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  root: { fontSize: text.sm, lineHeight: leading.sm },
  title: { fontWeight: 500 },
  description: { fontSize: text.xs, lineHeight: leading.xs, color: color.mutedForeground },
})

export default function SeparatorMenu() {
  return (
    <HStack gap={4} align="center" xstyle={styles.root}>
      <VStack gap={1}>
        <span {...stylex.props(styles.title)}>Settings</span>
        <span {...stylex.props(styles.description)}>Manage preferences</span>
      </VStack>
      <Separator orientation="vertical" />
      <VStack gap={1}>
        <span {...stylex.props(styles.title)}>Account</span>
        <span {...stylex.props(styles.description)}>Profile & security</span>
      </VStack>
      <Separator orientation="vertical" />
      <VStack gap={1}>
        <span {...stylex.props(styles.title)}>Help</span>
        <span {...stylex.props(styles.description)}>Support & docs</span>
      </VStack>
    </HStack>
  )
}
