import { Heading } from "@ui/base/heading"
import { VStack } from "@ui/base/stack"

export default function HeadingWeight() {
  return (
    <VStack gap={3}>
      <Heading weight="normal">Normal heading</Heading>
      <Heading weight="medium">Medium heading</Heading>
      <Heading weight="semibold">Semibold heading</Heading>
      <Heading weight="bold">Bold heading</Heading>
    </VStack>
  )
}
