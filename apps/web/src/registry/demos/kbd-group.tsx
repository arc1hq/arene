import * as stylex from "@stylexjs/stylex"
import { Kbd, KbdGroup } from "@ui/base/kbd"
import { color, leading, text } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  text: { color: color.mutedForeground, fontSize: text.sm, lineHeight: leading.sm },
})

export default function KbdGroupDemo() {
  return (
    <p {...stylex.props(styles.text)}>
      Use{" "}
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>{" "}
      to open the command palette, or <Kbd>Esc</Kbd> to close it.
    </p>
  )
}
