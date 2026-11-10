import * as stylex from "@stylexjs/stylex"
import { states } from "@ui/theme/states"
import { color, duration, leading, radius, space, text } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  control: {
    "--carbon-border-color": color.border,
    borderWidth: 1,
    borderStyle: "solid",
    borderRadius: radius.lg,
    paddingBlock: space.s1,
    paddingInline: space.s3,
    fontSize: text.sm,
    lineHeight: leading.sm,
    transitionProperty: "border-color, box-shadow",
    transitionDuration: {
      default: duration.color,
      "@media (prefers-reduced-motion: reduce)": "0s",
    },
  },
})

export default function StylingControl() {
  return (
    <button type="button" {...stylex.props(styles.control, states.focusRing)}>
      Focus me
    </button>
  )
}
