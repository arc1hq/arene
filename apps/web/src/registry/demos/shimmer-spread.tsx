import * as stylex from "@stylexjs/stylex"
import { Grid } from "@ui/base/grid"
import { VStack } from "@ui/base/stack"
import { textStyles } from "@ui/base/text"
import { shimmerStyles } from "@ui/lib/shimmer"
import { color, font, leading, space, text } from "@ui/theme/tokens.stylex"
import { widths } from "@ui/theme/widths"

const styles = stylex.create({
  label: {
    color: color.mutedForeground,
    fontFamily: font.mono,
    fontSize: text.xs,
    lineHeight: leading.xs,
  },
  narrow: { "--carbon-shimmer-spread": space.s4 },
  wide: { "--carbon-shimmer-spread": space.s24 },
})

const samples = [
  { label: "1rem", tuning: styles.narrow },
  { label: "6rem", tuning: styles.wide },
]

export default function ShimmerSpread() {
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
