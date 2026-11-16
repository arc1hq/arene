import { Container } from "@ui/base/container"

export default function ContainerRender() {
  return (
    <Container render={<section aria-label="Release summary" />} size="md">
      Your release summary
    </Container>
  )
}
