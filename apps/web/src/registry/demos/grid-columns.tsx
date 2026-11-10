import { Grid } from "@ui/base/grid"
import { VStack } from "@ui/base/stack"

export default function GridColumns() {
  return (
    <VStack gap={3}>
      <Grid columns={1} gap={2}>
        <div>Name</div>
        <div>Email</div>
        <div>Role</div>
      </Grid>
      <Grid columns={2} gap={2}>
        <div>Name</div>
        <div>Email</div>
        <div>Role</div>
      </Grid>
      <Grid columns={3} gap={2}>
        <div>Name</div>
        <div>Email</div>
        <div>Role</div>
      </Grid>
    </VStack>
  )
}
