import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui/base/button"
import { color } from "@ui/theme/tokens.stylex"

const theme = stylex.createTheme(color, {
  primary: "light-dark(oklch(0.45 0.15 260), oklch(0.8 0.1 260))",
  primaryForeground: "light-dark(oklch(0.99 0 0), oklch(0.15 0 0))",
})

export default function ThemingScope() {
  return (
    <div {...stylex.props(theme)}>
      <Button>Save changes</Button>
    </div>
  )
}
