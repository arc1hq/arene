import * as stylex from "@stylexjs/stylex"
import { MiddleTruncate } from "@ui/base/middle-truncate"
import { HStack, VStack } from "@ui/base/stack"
import { Text } from "@ui/base/text"
import { font, space } from "@ui/theme/tokens.stylex"
import { widths } from "@ui/theme/widths"

const styles = stylex.create({
  label: {
    flexShrink: 0,
    width: space.s16,
  },
  value: {
    flexGrow: 1,
    flexBasis: 0,
    minWidth: 0,
    fontFamily: font.mono,
  },
})

const commit = "6c37f5ec0c866624c17f543c65805bce4a8b67dc"

export default function MiddleTruncateEnd() {
  return (
    <VStack gap={3} xstyle={widths.xs}>
      {[4, 8, 16].map((end) => (
        <HStack key={end} gap={3} align="center">
          <Text size="xs" tone="muted" xstyle={styles.label}>
            end={end}
          </Text>
          <Text size="sm" xstyle={styles.value}>
            <MiddleTruncate end={end}>{commit}</MiddleTruncate>
          </Text>
        </HStack>
      ))}
    </VStack>
  )
}
