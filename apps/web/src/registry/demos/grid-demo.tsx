import { Grid } from "@ui/base/grid"
import { Heading } from "@ui/base/heading"
import { Text } from "@ui/base/text"
import { VStack } from "@ui/base/stack"

export default function GridDemo() {
  return (
    <Grid columns={2} gap={6}>
      <VStack gap={1}>
        <Heading>Production</Heading>
        <Text tone="muted">All services operational</Text>
      </VStack>
      <VStack gap={1}>
        <Heading>Preview</Heading>
        <Text tone="muted">Latest changes ready for review</Text>
      </VStack>
    </Grid>
  )
}
