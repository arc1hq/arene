import { Link } from "@tanstack/react-router"
import * as stylex from "@stylexjs/stylex"
import { color, duration, ease } from "@ui/theme/tokens.stylex"
import type { Change } from "@/lib/changelog"

const styles = stylex.create({
  link: {
    color: color.foreground,
    textDecorationLine: "underline",
    textDecorationColor: {
      default: color.transparent,
      ":hover": `color-mix(in oklab, ${color.foreground} 60%, transparent)`,
    },
    textUnderlineOffset: "4px",
    transitionProperty: "text-decoration-color",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
  },
})

export function ChangeText({ change }: { change: Change }) {
  if (!change.doc) return change.text
  return (
    <Link to="/docs/$" params={{ _splat: change.doc }} {...stylex.props(styles.link)}>
      {change.text}
    </Link>
  )
}
