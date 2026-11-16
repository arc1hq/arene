/* oxlint-disable jsx-a11y/prefer-tag-over-role */
import { Marker, MarkerContent } from "@ui/base/marker"
import { VStack } from "@ui/base/stack"
import { shimmerStyles } from "@ui/lib/shimmer"
import { widths } from "@ui/theme/widths"

export default function MarkerShimmer() {
  return (
    <VStack gap={8} xstyle={widths.sm}>
      <Marker role="status">
        <MarkerContent xstyle={shimmerStyles.base}>Thinking…</MarkerContent>
      </Marker>
      <Marker variant="separator" role="status">
        <MarkerContent xstyle={shimmerStyles.base}>Searching the docs</MarkerContent>
      </Marker>
    </VStack>
  )
}
