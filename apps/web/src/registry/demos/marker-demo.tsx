/* oxlint-disable jsx-a11y/prefer-tag-over-role */
import { Marker, MarkerContent, MarkerIcon } from "@ui/base/marker"
import { Spinner } from "@ui/base/spinner"
import { VStack } from "@ui/base/stack"
import { shimmerStyles } from "@ui/lib/shimmer"
import { widths } from "@ui/theme/widths"
import { GitBranchIcon } from "@phosphor-icons/react/dist/csr/GitBranch"
import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/csr/MagnifyingGlass"

export default function MarkerDemo() {
  return (
    <VStack gap={8} xstyle={widths.sm}>
      <Marker>
        <MarkerIcon>
          <GitBranchIcon />
        </MarkerIcon>
        <MarkerContent>Created branch fix/leap-years</MarkerContent>
      </Marker>
      <Marker role="status">
        <MarkerIcon>
          <Spinner />
        </MarkerIcon>
        <MarkerContent xstyle={shimmerStyles.base}>Thinking…</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerContent>Earlier messages summarised</MarkerContent>
      </Marker>
      <Marker>
        <MarkerIcon>
          <MagnifyingGlassIcon />
        </MarkerIcon>
        <MarkerContent>Searched 3 files</MarkerContent>
      </Marker>
    </VStack>
  )
}
