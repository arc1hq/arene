import { Text } from "@ui/base/text"
import { VStack } from "@ui/base/stack"

export default function TextTone() {
  return (
    <VStack gap={3}>
      <Text>Deployment complete</Text>
      <Text tone="muted">Last updated just now</Text>
    </VStack>
  )
}
