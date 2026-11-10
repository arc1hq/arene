import { Link } from "@tanstack/react-router"
import * as stylex from "@stylexjs/stylex"
import { Heading } from "@ui/base/heading"
import { VStack } from "@ui/base/stack"
import { Text } from "@ui/base/text"
import { color, space } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  notFound: { minHeight: "100svh", padding: space.s8 },
  link: { color: color.primary, textDecorationLine: "underline", textUnderlineOffset: "4px" },
})

export function NotFound() {
  return (
    <VStack align="center" justify="center" gap={4} xstyle={styles.notFound}>
      <Heading level={1} size="xl4" weight="bold">
        404
      </Heading>
      <Text render={<p />} size="lg" tone="muted">
        Page not found
      </Text>
      <Link to="/" {...stylex.props(styles.link)}>
        Go home
      </Link>
    </VStack>
  )
}
