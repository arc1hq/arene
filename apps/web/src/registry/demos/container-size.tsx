import { Container } from "@ui/base/container"
import { VStack } from "@ui/base/stack"

export default function ContainerSize() {
  return (
    <VStack gap={3}>
      <Container size="narrow">narrow: 12rem content column</Container>
      <Container size="xs">xs: 20rem content column</Container>
      <Container size="sm">sm: 24rem content column</Container>
      <Container size="md">md: 28rem content column</Container>
      <Container size="lg">lg: 32rem content column</Container>
      <Container size="xl3">xl3: 48rem content column</Container>
    </VStack>
  )
}
