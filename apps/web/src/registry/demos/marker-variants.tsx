import { Marker, MarkerContent } from "@ui/base/marker"
import { VStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"

export default function MarkerVariants() {
  return (
    <VStack gap={8} xstyle={widths.sm}>
      <Marker>
        <MarkerContent>A default marker for inline notes.</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerContent>A separator marker</MarkerContent>
      </Marker>
      <Marker variant="border">
        <MarkerContent>A border marker for row boundaries.</MarkerContent>
      </Marker>
    </VStack>
  )
}
