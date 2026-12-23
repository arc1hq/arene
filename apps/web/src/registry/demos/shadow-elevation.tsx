import * as stylex from "@stylexjs/stylex"
import { Grid } from "@ui/base/grid"
import { color, leading, radius, shadow, space, text } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  grid: { width: "100%", maxWidth: "28rem" },
  level: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    height: space.s24,
    borderRadius: radius.xl,
    color: color.foreground,
    fontSize: text.sm,
    lineHeight: leading.sm,
  },
})

const levels = stylex.create({
  raised: { backgroundColor: color.surfaceContainer, boxShadow: shadow.raised },
  popup: { backgroundColor: color.surfaceContainerHigh, boxShadow: shadow.popup },
  popupLifted: { backgroundColor: color.surfaceContainerHigh, boxShadow: shadow.popupLifted },
})

const names = ["raised", "popup", "popupLifted"] as const

export default function ShadowElevation() {
  return (
    <Grid columns={3} gap={6} xstyle={styles.grid}>
      {names.map((name) => (
        <div key={name} {...stylex.props(styles.level, levels[name])}>
          {name}
        </div>
      ))}
    </Grid>
  )
}
