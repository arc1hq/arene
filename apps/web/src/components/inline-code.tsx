import type { ReactNode } from "react"
import * as stylex from "@stylexjs/stylex"
import { color, font } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  code: {
    paddingBlock: "0.125em",
    paddingInline: "0.3em",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: color.border,
    borderRadius: "0.35em",
    backgroundColor: color.muted,
    fontFamily: font.mono,
    fontSize: "0.85em",
    lineHeight: "inherit",
  },
})

export function InlineCode({ children }: { children: ReactNode }) {
  return <code {...stylex.props(styles.code)}>{children}</code>
}
