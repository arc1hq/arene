import { choice, definePlayground, expr, from, jsx, range, snippet, ui } from "../../lib/playground"

const styles = `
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
})`

export default definePlayground({
  controls: {
    side: choice(["top", "bottom", "left", "right", "inline-start", "inline-end"], {
      fallback: "right",
    }),
    align: choice(["start", "center", "end"], { fallback: "start" }),
    sideOffset: range({ min: 0, max: 24, step: 1, initial: 0, fallback: 0 }),
    alignOffset: range({ min: -24, max: 24, step: 1, initial: 4, fallback: 4 }),
  },
  code: (props) =>
    snippet(
      [
        'import * as stylex from "@stylexjs/stylex"',
        ui(
          "context-menu",
          "ContextMenu",
          "ContextMenuContent",
          "ContextMenuItem",
          "ContextMenuSeparator",
          "ContextMenuTrigger",
        ),
        from("@/theme/tokens.stylex", "leading", "radius", "text", "width"),
        styles,
      ],
      jsx(
        "ContextMenu",
        {},
        jsx("ContextMenuTrigger", { xstyle: expr("styles.dropzone") }, "Right click here"),
        jsx(
          "ContextMenuContent",
          props,
          jsx("ContextMenuItem", {}, "Rename"),
          jsx("ContextMenuItem", {}, "Duplicate"),
          jsx("ContextMenuSeparator"),
          jsx("ContextMenuItem", { variant: "destructive" }, "Delete"),
        ),
      ),
    ),
})
