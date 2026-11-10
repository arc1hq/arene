import { Kbd, KbdGroup } from "@ui/base/kbd"
import { Text } from "@ui/base/text"

export default function KbdGroupDemo() {
  return (
    <Text render={<p />} size="sm" tone="muted">
      Use{" "}
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>{" "}
      to open the command palette, or <Kbd>Esc</Kbd> to close it.
    </Text>
  )
}
