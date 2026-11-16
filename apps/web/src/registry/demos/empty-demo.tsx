import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui/base/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@ui/base/empty"
import { HStack } from "@ui/base/stack"
import { FolderSimpleIcon } from "@phosphor-icons/react/dist/csr/FolderSimple"

const styles = stylex.create({
  empty: { width: "100%" },
})

export default function EmptyDemo() {
  return (
    <Empty xstyle={styles.empty}>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FolderSimpleIcon aria-hidden="true" />
        </EmptyMedia>
        <EmptyTitle>No notebooks yet</EmptyTitle>
        <EmptyDescription>
          Notebooks you write or import show up here. Start from a blank page or a template.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <HStack gap={2}>
          <Button>New notebook</Button>
          <Button variant="outline">Import notebook</Button>
        </HStack>
      </EmptyContent>
    </Empty>
  )
}
