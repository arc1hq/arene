import * as stylex from "@stylexjs/stylex"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@ui/base/context-menu"
import { leading, radius, text, width } from "@ui/theme/tokens.stylex"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./context-menu.controls"

const styles = stylex.create({
  dropzone: {
    display: "flex",
    aspectRatio: "16 / 9",
    width: "100%",
    maxWidth: width.xs,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.xl,
    borderWidth: 1,
    borderStyle: "dashed",
    fontSize: text.sm,
    lineHeight: leading.sm,
  },
})

export default function ContextMenuPlayground(props: PlaygroundValues<typeof controls>) {
  return (
    <ContextMenu>
      <ContextMenuTrigger xstyle={styles.dropzone}>Right click here</ContextMenuTrigger>
      <ContextMenuContent {...props}>
        <ContextMenuItem>Rename</ContextMenuItem>
        <ContextMenuItem>Duplicate</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}
