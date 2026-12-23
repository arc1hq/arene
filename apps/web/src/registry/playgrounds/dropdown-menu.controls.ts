import { choice, definePlayground, expr, jsx, range, snippet, ui } from "../../lib/playground"

export default definePlayground({
  controls: {
    side: choice(["top", "bottom", "left", "right", "inline-start", "inline-end"], {
      fallback: "bottom",
    }),
    align: choice(["start", "center", "end"], { fallback: "start" }),
    sideOffset: range({ min: 0, max: 24, step: 1, initial: 4, fallback: 4 }),
    alignOffset: range({ min: -24, max: 24, step: 1, initial: 0, fallback: 0 }),
  },
  code: (props) =>
    snippet(
      [
        ui("button", "Button"),
        ui(
          "dropdown-menu",
          "DropdownMenu",
          "DropdownMenuContent",
          "DropdownMenuGroup",
          "DropdownMenuItem",
          "DropdownMenuLabel",
          "DropdownMenuSeparator",
          "DropdownMenuTrigger",
        ),
      ],
      jsx(
        "DropdownMenu",
        {},
        jsx("DropdownMenuTrigger", { render: expr('<Button variant="outline" />') }, "Open"),
        jsx(
          "DropdownMenuContent",
          props,
          jsx(
            "DropdownMenuGroup",
            {},
            jsx("DropdownMenuLabel", {}, "Workspace"),
            jsx("DropdownMenuItem", {}, "Members"),
            jsx("DropdownMenuItem", {}, "Usage"),
          ),
          jsx("DropdownMenuSeparator"),
          jsx("DropdownMenuItem", {}, "Sign out"),
        ),
      ),
    ),
})
