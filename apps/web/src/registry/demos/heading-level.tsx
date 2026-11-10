import { Heading } from "@ui/base/heading"
import { VStack } from "@ui/base/stack"

export default function HeadingLevel() {
  return (
    <VStack gap={3}>
      <Heading level={1}>Level 1</Heading>
      <Heading level={2}>Level 2</Heading>
      <Heading level={3}>Level 3</Heading>
      <Heading level={4}>Level 4</Heading>
      <Heading level={5}>Level 5</Heading>
      <Heading level={6}>Level 6</Heading>
    </VStack>
  )
}
