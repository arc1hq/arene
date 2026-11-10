import { Container } from "@ui/base/container"
import { Heading } from "@ui/base/heading"
import { Text } from "@ui/base/text"
import { VStack } from "@ui/base/stack"

export default function ContainerDemo() {
  return (
    <Container size="md">
      <VStack gap={2}>
        <Heading>Welcome to carbon</Heading>
        <Text tone="muted">Build consistent interfaces with components you own.</Text>
      </VStack>
    </Container>
  )
}
