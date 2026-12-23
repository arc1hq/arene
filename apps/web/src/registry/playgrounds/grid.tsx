import { Grid, type GridProps } from "@ui/base/grid"
import { Heading } from "@ui/base/heading"
import { VStack } from "@ui/base/stack"
import { Text } from "@ui/base/text"
import { widths } from "@ui/theme/widths"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./grid.controls"

export default function GridPlayground({
  columns,
  minWidth,
  gap,
}: PlaygroundValues<typeof controls>) {
  const tracks =
    minWidth === "none" ? { columns: Number(columns) as GridProps["columns"] } : { minWidth }

  return (
    <Grid {...tracks} gap={Number(gap) as GridProps["gap"]} xstyle={widths.xl3}>
      <VStack gap={1}>
        <Heading>Production</Heading>
        <Text tone="muted">All services operational</Text>
      </VStack>
      <VStack gap={1}>
        <Heading>Preview</Heading>
        <Text tone="muted">Ready for review</Text>
      </VStack>
      <VStack gap={1}>
        <Heading>Staging</Heading>
        <Text tone="muted">Deploying now</Text>
      </VStack>
      <VStack gap={1}>
        <Heading>Development</Heading>
        <Text tone="muted">Updated an hour ago</Text>
      </VStack>
    </Grid>
  )
}
