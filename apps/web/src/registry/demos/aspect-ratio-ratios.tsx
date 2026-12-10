import * as stylex from "@stylexjs/stylex"
import { AspectRatio } from "@ui/base/aspect-ratio"
import { Grid } from "@ui/base/grid"
import { color, leading, radius, text } from "@ui/theme/tokens.stylex"
import { widths } from "@ui/theme/widths"

const styles = stylex.create({
  box: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.lg,
    backgroundColor: color.muted,
    color: color.mutedForeground,
    fontSize: text.sm,
    lineHeight: leading.sm,
    fontVariantNumeric: "tabular-nums",
  },
})

const ratios = [
  { label: "1 / 1", ratio: 1 },
  { label: "4 / 3", ratio: 4 / 3 },
  { label: "16 / 9", ratio: 16 / 9 },
]

export default function AspectRatioRatios() {
  return (
    <Grid columns={3} gap={4} xstyle={widths.md}>
      {ratios.map(({ label, ratio }) => (
        <AspectRatio key={label} ratio={ratio} xstyle={styles.box}>
          {label}
        </AspectRatio>
      ))}
    </Grid>
  )
}
