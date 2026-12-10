import type { Root } from "mdast"
import { visit } from "unist-util-visit"

export function remarkLiteralDirectives() {
  return (tree: Root) => {
    visit(tree, "textDirective", (node, index, parent) => {
      if (!parent || index === undefined) return
      const label = node.children.length > 0 ? [{ type: "text" as const, value: "[" }] : []
      const close = node.children.length > 0 ? [{ type: "text" as const, value: "]" }] : []
      parent.children.splice(
        index,
        1,
        { type: "text", value: `:${node.name}` },
        ...label,
        ...node.children,
        ...close,
      )
      return index
    })
  }
}
