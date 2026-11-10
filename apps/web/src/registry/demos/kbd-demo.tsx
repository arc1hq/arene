import { Kbd, KbdGroup } from "@ui/base/kbd"
import { VStack } from "@ui/base/stack"
import { Text } from "@ui/base/text"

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
        <Text size="xs" tone="muted">
          +
        </Text>
        <Kbd>B</Kbd>
      </KbdGroup>
    </VStack>
  )
}
