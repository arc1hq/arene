import { useId } from "react"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { color } from "@ui/theme/tokens.stylex"

const R = 8
const W = Math.sqrt(3) * R
const H = 3 * R
const cell = `M0 ${R / 2} L${W / 2} 0 L${W} ${R / 2} L${W} ${(3 * R) / 2} L${W / 2} ${2 * R} L0 ${(3 * R) / 2} Z M${W / 2} ${2 * R} L${W / 2} ${3 * R}`
const atoms: [number, number][] = [
  [W / 2, 0],
  [W, R / 2],
  [W, (3 * R) / 2],
  [W / 2, 2 * R],
  [0, R / 2],
  [0, (3 * R) / 2],
]

const styles = stylex.create({
  root: {
    display: { default: "none", [breakpoints.md]: "block" },
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    pointerEvents: "none",
    color: color.border,
    maskImage: "linear-gradient(to right, transparent 10%, black 50%, transparent 85%)",
  },
  atom: { fill: color.mutedForeground, opacity: 0.35 },
})

export function GrapheneLattice({ xstyle }: { xstyle?: StyleXStyles }) {
  const id = useId()
  return (
    <svg aria-hidden {...stylex.props(styles.root, xstyle)}>
      <defs>
        <pattern id={id} width={W} height={H} patternUnits="userSpaceOnUse">
          <path d={cell} fill="none" stroke="currentColor" strokeWidth={1} />
          {atoms.map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={1.25} {...stylex.props(styles.atom)} />
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}
