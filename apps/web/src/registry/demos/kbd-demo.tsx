import * as stylex from "@stylexjs/stylex"
import { Kbd, KbdGroup } from "@ui/base/kbd"
import { VStack } from "@ui/base/stack"
import { color, leading, text } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  plus: { color: color.mutedForeground, fontSize: text.xs, lineHeight: leading.xs },
})

export default function KbdDemo() {
  return (
    <VStack gap={4} align="center">
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>⇧</Kbd>
        <Kbd>⌥</Kbd>
        <Kbd>⌃</Kbd>
      </KbdGroup>
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <span {...stylex.props(styles.plus)}>+</span>
        <Kbd>B</Kbd>
      </KbdGroup>
    </VStack>
  )
}
