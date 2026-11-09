import { Link } from "@tanstack/react-router"
import * as stylex from "@stylexjs/stylex"
import { VStack } from "@ui/base/stack"
import { color, leading, space, text, tracking } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  notFound: { minHeight: "100svh", padding: space.s8 },
  code: {
    fontSize: text.xl4,
    lineHeight: leading.xl4,
    fontWeight: 700,
    letterSpacing: tracking.tight,
  },
  message: { color: color.mutedForeground, fontSize: text.lg, lineHeight: leading.lg },
  link: { color: color.primary, textDecorationLine: "underline", textUnderlineOffset: "4px" },
})

export function NotFound() {
  return (
    <VStack align="center" justify="center" gap={4} xstyle={styles.notFound}>
      <h1 {...stylex.props(styles.code)}>404</h1>
      <p {...stylex.props(styles.message)}>Page not found</p>
      <Link to="/" {...stylex.props(styles.link)}>
        Go home
      </Link>
    </VStack>
  )
}
