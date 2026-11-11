import { Marker, MarkerContent } from "@ui/base/marker"
import { VStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"

export default function MarkerSeparator() {
  return (
    <VStack gap={8} xstyle={widths.sm}>
      <Marker variant="separator">
        <MarkerContent>Today</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerContent>Worked for 42s</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerContent>Conversation compacted</MarkerContent>
      </Marker>
    </VStack>
  )
}
