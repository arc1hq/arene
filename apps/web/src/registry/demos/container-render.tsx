import { Container } from "@ui/base/container"

export default function ContainerRender() {
  return (
    <Container render={<section aria-label="Project overview" />} size="md">
      Your project overview
    </Container>
  )
}
