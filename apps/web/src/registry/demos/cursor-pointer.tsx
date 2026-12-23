import type { CSSProperties } from "react"
import { Button } from "@ui/base/button"
import { HStack, VStack } from "@ui/base/stack"
import { Switch } from "@ui/base/switch"
import { Text } from "@ui/base/text"

const hand: CSSProperties & { "--arene-cursor": string } = { "--arene-cursor": "pointer" }

function Controls({ name }: { name: string }) {
  return (
    <HStack align="center" gap={3}>
      <Button variant="outline">Save</Button>
      <Switch aria-label={name} />
    </HStack>
  )
}

export default function CursorPointer() {
  return (
    <HStack gap={12} wrap="wrap" justify="center">
      <VStack align="center" gap={3}>
        <Controls name="Arrow" />
        <Text size="xs" tone="muted">
          Default
        </Text>
      </VStack>
      <VStack align="center" gap={3} style={hand}>
        <Controls name="Hand" />
        <Text size="xs" tone="muted">
          --arene-cursor: pointer
        </Text>
      </VStack>
    </HStack>
  )
}
