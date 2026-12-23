import { choice, definePlayground, jsx, snippet, toggle, ui } from "../../lib/playground"

const menus = [
  ["File", ["New document", "Open", "Print"]],
  ["Edit", ["Undo", "Redo", "Find"]],
  ["View", ["Zoom in", "Zoom out", "Focus mode"]],
] as const

export default definePlayground({
  controls: {
    orientation: choice(["horizontal", "vertical"], { fallback: "horizontal" }),
    side: choice(["top", "bottom", "left", "right", "inline-start", "inline-end"], {
      fallback: "bottom",
    }),
    align: choice(["start", "center", "end"], { fallback: "start" }),
    disabled: toggle(),
  },
  code: ({ side, align, ...props }) =>
    snippet(
      [
        ui(
          "menubar",
          "Menubar",
          "MenubarContent",
          "MenubarGroup",
          "MenubarItem",
          "MenubarMenu",
          "MenubarTrigger",
        ),
      ],
      jsx(
        "Menubar",
        props,
        ...menus.map(([label, items]) =>
          jsx(
            "MenubarMenu",
            {},
            jsx("MenubarTrigger", {}, label),
            jsx(
              "MenubarContent",
              { side, align },
              jsx("MenubarGroup", {}, ...items.map((item) => jsx("MenubarItem", {}, item))),
            ),
          ),
        ),
      ),
    ),
})
