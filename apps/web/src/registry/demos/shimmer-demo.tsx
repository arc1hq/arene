import * as stylex from "@stylexjs/stylex"
import { textStyles } from "@ui/base/text"
import { shimmerStyles } from "@ui/lib/shimmer"

export default function ShimmerDemo() {
  return (
    <p {...stylex.props(textStyles.sizes.sm, textStyles.tones.muted, shimmerStyles.base)}>
      Generating response…
    </p>
  )
}
