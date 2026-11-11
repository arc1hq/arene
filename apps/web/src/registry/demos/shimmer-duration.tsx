import * as stylex from "@stylexjs/stylex"
import { Grid } from "@ui/base/grid"
import { VStack } from "@ui/base/stack"
import { textStyles } from "@ui/base/text"
import { shimmerStyles } from "@ui/lib/shimmer"
import { color, font, leading, text } from "@ui/theme/tokens.stylex"
import { widths } from "@ui/theme/widths"

const styles = stylex.create({
  label: {
    color: color.mutedForeground,
    fontFamily: font.mono,
    fontSize: text.xs,
    lineHeight: leading.xs,
  },
  fast: { "--carbon-shimmer-duration": "1s" },
})

const samples = [
  { label: "2s", tuning: null },
  { label: "1s", tuning: styles.fast },
]

export default function ShimmerDuration() {
  return (
    <Grid columns={2} gap={6} xstyle={widths.lg}>
      {samples.map(({ label, tuning }) => (
        <VStack key={label} align="center" gap={3}>
          <p
            {...stylex.props(
              textStyles.sizes.sm,
              textStyles.tones.muted,
              shimmerStyles.base,
              tuning,
            )}
          >
            Generating response…
          </p>
          <p {...stylex.props(styles.label)}>{label}</p>
        </VStack>
      ))}
    </Grid>
  )
}
