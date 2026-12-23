import { choice, definePlayground, icon, jsx, snippet, ui } from "../../lib/playground"

const atStart = (position: string) => position === "start" || position === "both"
const atEnd = (position: string) => position === "end" || position === "both"

export default definePlayground({
  controls: {
    variant: choice(
      [
        "default",
        "secondary",
        "destructive",
        "info",
        "success",
        "warning",
        "outline",
        "ghost",
        "link",
      ],
      { fallback: "default" },
    ),
    iconPosition: choice(["none", "start", "end", "both"], { fallback: "none" }),
  },
  code: (props, { iconPosition }) =>
    snippet(
      [
        atEnd(iconPosition) && icon("ArrowUpRight"),
        atStart(iconPosition) && icon("SealCheck"),
        ui("badge", "Badge"),
      ],
      jsx(
        "Badge",
        props,
        atStart(iconPosition) && '<SealCheckIcon aria-hidden="true" />',
        "Peer reviewed",
        atEnd(iconPosition) && '<ArrowUpRightIcon aria-hidden="true" />',
      ),
    ),
})
