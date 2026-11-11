/* oxlint-disable jsx-a11y/prefer-tag-over-role */
import { Marker, MarkerContent, MarkerIcon } from "@ui/base/marker"
import { Spinner } from "@ui/base/spinner"
import { VStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"

export default function MarkerStatus() {
  return (
    <VStack gap={8} xstyle={widths.sm}>
      <Marker role="status">
        <MarkerIcon>
          <Spinner />
        </MarkerIcon>
        <MarkerContent>Compacting conversation</MarkerContent>
      </Marker>
      <Marker variant="separator" role="status">
        <MarkerIcon>
          <Spinner />
        </MarkerIcon>
        <MarkerContent>Running tests</MarkerContent>
      </Marker>
    </VStack>
  )
}
