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
  steep: { "--carbon-shimmer-angle": "45deg" },
})

const samples = [
  { label: "20deg", tuning: null },
  { label: "45deg", tuning: styles.steep },
]

export default function ShimmerAngle() {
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
