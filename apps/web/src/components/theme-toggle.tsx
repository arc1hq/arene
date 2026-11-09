import * as stylex from "@stylexjs/stylex"
import { Monitor, Moon, Sun } from "lucide-react"
import { Button } from "@ui/base/button"
import { duration, ease, space } from "@ui/theme/tokens.stylex"
import { themeIcon } from "@/styles/tokens.stylex"
import { useTheme } from "./theme-provider"

const styles = stylex.create({
  trigger: { position: "relative" },
  glyph: {
    width: space.s4,
    height: space.s4,
    transitionProperty: "transform",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
  },
  sun: { transform: themeIcon.sun },
  moon: { position: "absolute", transform: themeIcon.moon },
  system: { position: "absolute", transform: themeIcon.system },
})

const nextTheme = { light: "dark", dark: "system", system: "light" } as const
const labels = { light: "Light", dark: "Dark", system: "System" }

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const next = nextTheme[theme]

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label={`Theme: ${labels[theme]}. Switch to ${labels[next]}`}
      title={`Theme: ${labels[theme]}`}
      onClick={() => setTheme(next)}
      xstyle={styles.trigger}
    >
      <Sun aria-hidden {...stylex.props(styles.glyph, styles.sun)} />
      <Moon aria-hidden {...stylex.props(styles.glyph, styles.moon)} />
      <Monitor aria-hidden {...stylex.props(styles.glyph, styles.system)} />
    </Button>
  )
}
