import { choice, definePlayground, expr, jsx, snippet, ui } from "../../lib/playground"

export default definePlayground({
  controls: {
    direction: choice(["horizontal", "vertical"], { fallback: "vertical" }),
    justify: choice(["start", "center", "end", "between", "around", "evenly"]),
    align: choice(["start", "center", "end", "stretch", "baseline"]),
    gap: choice(
      ["0", "0.5", "1", "1.5", "2", "2.5", "3", "3.5", "4", "5", "6", "8", "10", "12", "16", "24"],
      { initial: "3" },
    ),
  },
  code: (props, { gap }) =>
    snippet(
      [ui("button", "Button"), ui("heading", "Heading"), ui("stack", "Stack"), ui("text", "Text")],
      jsx(
        "Stack",
        { ...props, gap: expr(gap), width: "100%", minHeight: "14rem" },
        jsx("Heading", { size: "xl2" }, "Deployments"),
        jsx("Text", { tone: "muted" }, "12 this week"),
        jsx("Button", { variant: "outline" }, "View all"),
      ),
    ),
})
