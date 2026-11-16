import { Marker, MarkerContent } from "@ui/base/marker"
import { VStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"

export default function MarkerVariants() {
  return (
    <VStack gap={8} xstyle={widths.sm}>
      <Marker>
        <MarkerContent>The default marker sits inline with the text.</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerContent>The separator variant</MarkerContent>
      </Marker>
      <Marker variant="border">
        <MarkerContent>The border variant marks off a row.</MarkerContent>
      </Marker>
    </VStack>
  )
}
