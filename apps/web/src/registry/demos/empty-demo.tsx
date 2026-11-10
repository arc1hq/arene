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
        <EmptyTitle>No projects yet</EmptyTitle>
        <EmptyDescription>
          You haven&apos;t created any projects yet. Get started by creating your first project.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <HStack gap={2}>
          <Button>Create project</Button>
          <Button variant="outline">Import project</Button>
        </HStack>
      </EmptyContent>
    </Empty>
  )
}
