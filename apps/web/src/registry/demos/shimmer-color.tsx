import * as stylex from "@stylexjs/stylex"
import { VStack } from "@ui/base/stack"
import { textStyles } from "@ui/base/text"
import { shimmerStyles } from "@ui/lib/shimmer"
import { color } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  info: { "--carbon-shimmer-color": `color-mix(in oklab, ${color.info} 60%, transparent)` },
  success: { "--carbon-shimmer-color": color.success },
})

export default function ShimmerColor() {
  return (
    <VStack align="center" gap={2}>
      <p
        {...stylex.props(
          textStyles.sizes.sm,
          textStyles.tones.muted,
          shimmerStyles.base,
          styles.info,
        )}
      >
        Generating response…
      </p>
      <p
        {...stylex.props(
          textStyles.sizes.sm,
          textStyles.tones.muted,
          shimmerStyles.base,
          styles.success,
        )}
      >
        Generating response…
      </p>
    </VStack>
  )
}
