import { Text } from "@ui/base/text"
import { VStack } from "@ui/base/stack"

export default function TextDemo() {
  return (
    <VStack gap={3}>
      <Text weight="medium">Deployment complete</Text>
      <Text tone="muted">Your changes are live on carbon.style.</Text>
      <Text size="xs" tone="muted">
        Updated just now
      </Text>
    </VStack>
  )
}
