import { Text } from "@ui/base/text"
import { VStack } from "@ui/base/stack"

export default function TextSize() {
  return (
    <VStack gap={3}>
      <Text size="xs">Updated just now</Text>
      <Text size="sm">Changes are saved automatically.</Text>
      <Text size="base">Read the project overview.</Text>
      <Text size="lg">Build something useful.</Text>
      <Text size="xl2">Your next project</Text>
      <Text size="xl3">Start building</Text>
      <Text size="xl4">Made for the web</Text>
    </VStack>
  )
}
