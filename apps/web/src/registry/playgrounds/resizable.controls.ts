import {
  choice,
  definePlayground,
  expr,
  from,
  jsx,
  snippet,
  toggle,
  ui,
} from "../../lib/playground"

const styles = `
const styles = stylex.create({
  group: {
    maxWidth: width.sm,
    minHeight: "14rem",
    borderRadius: radius.lg,
    borderWidth: 1,
    borderStyle: "solid",
  },
})`

const label = (name: string) =>
  jsx(
    "VStack",
    { align: "center", justify: "center", height: "100%" },
    jsx("Text", { size: "sm", weight: "semibold" }, name),
  )

export default definePlayground({
  controls: {
    orientation: choice(["horizontal", "vertical"], { fallback: "horizontal" }),
    withHandle: toggle({ initial: true }),
  },
  code: ({ orientation, withHandle }) => {
    const handle = jsx("ResizableHandle", { withHandle })
    return snippet(
      [
        'import * as stylex from "@stylexjs/stylex"',
        ui("resizable", "ResizableHandle", "ResizablePanel", "ResizablePanelGroup"),
        ui("stack", "VStack"),
        ui("text", "Text"),
        from("@/theme/tokens.stylex", "radius", "width"),
        styles,
      ],
      jsx(
        "ResizablePanelGroup",
        { orientation, xstyle: expr("styles.group") },
        jsx("ResizablePanel", { defaultSize: "50%" }, label("One")),
        handle,
        jsx(
          "ResizablePanel",
          { defaultSize: "50%" },
          jsx(
            "ResizablePanelGroup",
            { orientation: orientation === "vertical" ? undefined : "vertical" },
            jsx("ResizablePanel", { defaultSize: "40%" }, label("Two")),
            handle,
            jsx("ResizablePanel", { defaultSize: "60%" }, label("Three")),
          ),
        ),
      ),
    )
  },
})
