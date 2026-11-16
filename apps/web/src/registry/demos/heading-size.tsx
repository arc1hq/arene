import { Heading } from "@ui/base/heading"
import { VStack } from "@ui/base/stack"

export default function HeadingSize() {
  return (
    <VStack gap={3}>
      <Heading size="sm">Contact details</Heading>
      <Heading size="base">Notifications</Heading>
      <Heading size="lg">Team members</Heading>
      <Heading size="xl2">Project settings</Heading>
      <Heading size="xl3">Account overview</Heading>
      <Heading size="xl4">Build with carbon</Heading>
    </VStack>
  )
}
