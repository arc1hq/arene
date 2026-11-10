import * as stylex from "@stylexjs/stylex"
import { Stack } from "@ui/base/stack"
import { Text } from "@ui/base/text"
import { breakpoints } from "@ui/theme/breakpoints.stylex"

const styles = stylex.create({
  row: { flexDirection: { default: "column", [breakpoints.md]: "row" } },
})

export default function LayoutDirection() {
  return (
    <Stack gap={4} xstyle={styles.row}>
      <Text>Project name</Text>
      <Text tone="muted">Updated today</Text>
    </Stack>
  )
}
