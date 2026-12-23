import { choice, definePlayground, expr, jsx, range, snippet, ui } from "../../lib/playground"

export default definePlayground({
  controls: {
    side: choice(["top", "bottom", "left", "right"], { fallback: "top" }),
    align: choice(["start", "center", "end"], { fallback: "center" }),
    sideOffset: range({ min: 0, max: 24, step: 1, initial: 4, fallback: 4 }),
    alignOffset: range({ min: -24, max: 24, step: 1, initial: 0, fallback: 0 }),
  },
  code: (props) =>
    snippet(
      [ui("button", "Button"), ui("tooltip", "Tooltip", "TooltipContent", "TooltipTrigger")],
      jsx(
        "Tooltip",
        {},
        jsx("TooltipTrigger", { render: expr('<Button variant="outline" />') }, "Hover"),
        jsx("TooltipContent", props, "Pin to sidebar"),
      ),
    ),
})
