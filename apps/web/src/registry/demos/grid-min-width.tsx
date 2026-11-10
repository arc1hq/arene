import { Grid } from "@ui/base/grid"
import { VStack } from "@ui/base/stack"

export default function GridMinWidth() {
  return (
    <VStack gap={3}>
      <Grid minWidth="narrow" gap={4}>
        <div>narrow: Project settings</div>
        <div>Team members</div>
      </Grid>
      <Grid minWidth="xs" gap={4}>
        <div>xs: Project settings</div>
        <div>Team members</div>
      </Grid>
    </VStack>
  )
}
