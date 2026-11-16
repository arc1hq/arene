import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui/base/button"
import { Card, CardContent, CardHeader, CardTitle } from "@ui/base/card"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  collapsibleStyles,
} from "@ui/base/collapsible"
import { VStack } from "@ui/base/stack"
import { color, space } from "@ui/theme/tokens.stylex"
import { CaretRightIcon } from "@phosphor-icons/react/dist/csr/CaretRight"
import { FileIcon } from "@phosphor-icons/react/dist/csr/File"
import { FolderIcon } from "@phosphor-icons/react/dist/csr/Folder"

const styles = stylex.create({
  card: { width: "100%", maxWidth: "16rem" },
  row: { width: "100%", justifyContent: "flex-start" },
  file: { color: color.foreground },
  children: { marginBlockStart: space.s1, marginInlineStart: space.s5 },
})

type FileTreeItem = { name: string; items?: FileTreeItem[] }

const fileTree: FileTreeItem[] = [
  {
    name: "components",
    items: [
      {
        name: "ui",
        items: [{ name: "button.tsx" }, { name: "card.tsx" }, { name: "input.tsx" }],
      },
      { name: "site-header.tsx" },
      { name: "docs-sidebar.tsx" },
    ],
  },
  {
    name: "lib",
    items: [{ name: "state-styles.ts" }, { name: "field-state.ts" }],
  },
  {
    name: "theme",
    items: [{ name: "tokens.stylex.ts" }, { name: "markers.stylex.ts" }],
  },
  { name: "app.tsx" },
  { name: "router.tsx" },
  { name: "package.json" },
]

function TreeItem({ item }: { item: FileTreeItem }) {
  if (item.items) {
    return (
      <Collapsible>
        <CollapsibleTrigger render={<Button variant="ghost" size="sm" xstyle={styles.row} />}>
          <CaretRightIcon aria-hidden="true" {...stylex.props(collapsibleStyles.chevronInline)} />
          <FolderIcon aria-hidden="true" />
          {item.name}
        </CollapsibleTrigger>
        <CollapsibleContent xstyle={styles.children}>
          <VStack gap={1}>
            {item.items.map((child) => (
              <TreeItem key={child.name} item={child} />
            ))}
          </VStack>
        </CollapsibleContent>
      </Collapsible>
    )
  }
  return (
    <Button variant="link" size="sm" xstyle={[styles.row, styles.file]}>
      <FileIcon aria-hidden="true" />
      {item.name}
    </Button>
  )
}

export default function CollapsibleFileTree() {
  return (
    <Card size="sm" xstyle={styles.card}>
      <CardHeader>
        <CardTitle>Explorer</CardTitle>
      </CardHeader>
      <CardContent>
        <VStack gap={1}>
          {fileTree.map((item) => (
            <TreeItem key={item.name} item={item} />
          ))}
        </VStack>
      </CardContent>
    </Card>
  )
}
