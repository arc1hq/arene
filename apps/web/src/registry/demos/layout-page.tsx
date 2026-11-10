import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui/base/button"
import { Container } from "@ui/base/container"
import { Grid } from "@ui/base/grid"
import { Heading } from "@ui/base/heading"
import { Stack } from "@ui/base/stack"
import { Text } from "@ui/base/text"
import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { color, radius, space } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  header: { flexDirection: { default: "column", [breakpoints.md]: "row" } },
  summary: {
    padding: space.s4,
    backgroundColor: color.muted,
    borderRadius: radius.lg,
  },
})

export default function LayoutPage() {
  return (
    <Container render={<section aria-label="Projects" />}>
      <Stack gap={6} paddingBlock={6}>
        <Stack gap={4} justify="between" xstyle={styles.header}>
          <Stack gap={2}>
            <Heading>Projects</Heading>
            <Text render={<p />} tone="muted">
              Your team's current work.
            </Text>
          </Stack>
          <Button>Create project</Button>
        </Stack>
        <Grid minWidth="narrow" gap={4}>
          {["Website", "Mobile app", "Documentation"].map((name) => (
            <Stack key={name} gap={2} xstyle={styles.summary}>
              <Heading level={3} size="lg">
                {name}
              </Heading>
              <Text size="sm" tone="muted">
                Updated today
              </Text>
            </Stack>
          ))}
        </Grid>
      </Stack>
    </Container>
  )
}
