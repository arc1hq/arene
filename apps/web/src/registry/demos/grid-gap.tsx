import { Grid } from "@ui/base/grid"
import { VStack } from "@ui/base/stack"

export default function GridGap() {
  return (
    <VStack gap={3}>
      <Grid columns={2} gap={0}>
        <div>Gap 0</div>
        <div>Preview</div>
      </Grid>
      <Grid columns={2} gap={0.5}>
        <div>Gap 0.5</div>
        <div>Preview</div>
      </Grid>
      <Grid columns={2} gap={1}>
        <div>Gap 1</div>
        <div>Preview</div>
      </Grid>
      <Grid columns={2} gap={1.5}>
        <div>Gap 1.5</div>
        <div>Preview</div>
      </Grid>
      <Grid columns={2} gap={2}>
        <div>Gap 2</div>
        <div>Preview</div>
      </Grid>
      <Grid columns={2} gap={2.5}>
        <div>Gap 2.5</div>
        <div>Preview</div>
      </Grid>
      <Grid columns={2} gap={3}>
        <div>Gap 3</div>
        <div>Preview</div>
      </Grid>
      <Grid columns={2} gap={3.5}>
        <div>Gap 3.5</div>
        <div>Preview</div>
      </Grid>
      <Grid columns={2} gap={4}>
        <div>Gap 4</div>
        <div>Preview</div>
      </Grid>
      <Grid columns={2} gap={5}>
        <div>Gap 5</div>
        <div>Preview</div>
      </Grid>
      <Grid columns={2} gap={6}>
        <div>Gap 6</div>
        <div>Preview</div>
      </Grid>
      <Grid columns={2} gap={8}>
        <div>Gap 8</div>
        <div>Preview</div>
      </Grid>
      <Grid columns={2} gap={10}>
        <div>Gap 10</div>
        <div>Preview</div>
      </Grid>
      <Grid columns={2} gap={12}>
        <div>Gap 12</div>
        <div>Preview</div>
      </Grid>
      <Grid columns={2} gap={16}>
        <div>Gap 16</div>
        <div>Preview</div>
      </Grid>
      <Grid columns={2} gap={24}>
        <div>Gap 24</div>
        <div>Preview</div>
      </Grid>
    </VStack>
  )
}
