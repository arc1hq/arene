import { Text } from "@ui/base/text"
import { VStack } from "@ui/base/stack"

export default function TextWeight() {
  return (
    <VStack gap={3}>
      <Text weight="normal">Normal text</Text>
      <Text weight="medium">Medium text</Text>
      <Text weight="semibold">Semibold text</Text>
      <Text weight="bold">Bold text</Text>
    </VStack>
  )
}
