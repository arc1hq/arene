import { Grid } from "@ui/base/grid"

export default function GridRender() {
  return (
    <Grid render={<section aria-label="Project details" />} columns={2} gap={4}>
      <div>Name: carbon</div>
      <div>Status: active</div>
    </Grid>
  )
}
