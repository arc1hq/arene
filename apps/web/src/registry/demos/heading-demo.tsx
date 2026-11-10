import { Heading } from "@ui/base/heading"
import { Text } from "@ui/base/text"
import { VStack } from "@ui/base/stack"

export default function HeadingDemo() {
  return (
    <VStack gap={3}>
      <Heading>Project settings</Heading>
      <Text tone="muted">Manage your project and its members.</Text>
    </VStack>
  )
}
