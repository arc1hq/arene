import * as stylex from "@stylexjs/stylex"
import { states } from "@ui/theme/states"
import { color, leading, radius, space, text } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  tray: {
    width: "100%",
    maxWidth: "20rem",
    "--arene-tray-radius": radius.xl4,
    "--arene-tray-inset": space.s2,
  },
  panel: {
    padding: space.s5,
    color: color.mutedForeground,
    fontSize: text.sm,
    lineHeight: leading.sm,
    textAlign: "center",
  },
})

export default function RadiusNested() {
  return (
    <div {...stylex.props(states.tray, states.trayStack, styles.tray)}>
      <div {...stylex.props(states.trayPanel, styles.panel)}>24px outside, 8px inset</div>
      <div {...stylex.props(states.trayPanel, styles.panel)}>16px inside</div>
    </div>
  )
}
