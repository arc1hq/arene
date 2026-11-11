import * as stylex from "@stylexjs/stylex"
import { Marker, MarkerContent, MarkerIcon } from "@ui/base/marker"
import { VStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"
import { BookOpenTextIcon } from "@phosphor-icons/react/dist/csr/BookOpenText"
import { GitBranchIcon } from "@phosphor-icons/react/dist/csr/GitBranch"
import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/csr/MagnifyingGlass"

const styles = stylex.create({
  stacked: { flexDirection: "column" },
})

export default function MarkerIconDemo() {
  return (
    <VStack gap={12} xstyle={widths.sm}>
      <Marker>
        <MarkerIcon>
          <GitBranchIcon />
        </MarkerIcon>
        <MarkerContent>Switched to a new branch</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerIcon>
          <MagnifyingGlassIcon />
        </MarkerIcon>
        <MarkerContent>Explored 4 files</MarkerContent>
      </Marker>
      <Marker xstyle={styles.stacked}>
        <MarkerIcon>
          <BookOpenTextIcon />
        </MarkerIcon>
        <MarkerContent>Syncing completed</MarkerContent>
      </Marker>
    </VStack>
  )
}
