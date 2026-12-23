import * as stylex from "@stylexjs/stylex"
import { HStack, VStack } from "@ui/base/stack"
import { Text } from "@ui/base/text"
import { color, line, radius, space, width } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  scale: { maxWidth: width.sm },
  box: {
    width: space.s16,
    height: space.s16,
    backgroundColor: color.muted,
    boxShadow: `inset 0 0 0 ${line.hairline} ${color.border}`,
  },
})

const corners = stylex.create({
  xs: { borderRadius: radius.xs },
  sm: { borderRadius: radius.sm },
  md: { borderRadius: radius.md },
  lg: { borderRadius: radius.lg },
  xl: { borderRadius: radius.xl },
  xl2: { borderRadius: radius.xl2 },
  xl4: { borderRadius: radius.xl4 },
  full: { borderRadius: radius.full },
})

const names = ["xs", "sm", "md", "lg", "xl", "xl2", "xl4", "full"] as const

export default function RadiusScale() {
  return (
    <HStack wrap="wrap" justify="center" gap={6} xstyle={styles.scale}>
      {names.map((name) => (
        <VStack key={name} align="center" gap={2}>
          <div {...stylex.props(styles.box, corners[name])} />
          <Text size="xs" tone="muted">
            {name}
          </Text>
        </VStack>
      ))}
    </HStack>
  )
}
