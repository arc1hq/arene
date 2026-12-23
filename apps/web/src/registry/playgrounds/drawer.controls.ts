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

const outline = expr('<Button variant="outline" />')

export default definePlayground({
  controls: {
    swipeDirection: choice(["up", "right", "down", "left"], { fallback: "down" }),
    showSwipeHandle: toggle(),
    modal: toggle({ fallback: true }),
  },
  code: (props) =>
    snippet(
      [
        ui("button", "Button"),
        ui(
          "drawer",
          "Drawer",
          "DrawerClose",
          "DrawerContent",
          "DrawerDescription",
          "DrawerFooter",
          "DrawerHeader",
          "DrawerTitle",
          "DrawerTrigger",
        ),
        ui("field", "Field", "FieldLabel"),
        ui("input", "Input"),
        ui("stack", "VStack"),
        from("@/theme/widths", "widths"),
      ],
      jsx(
        "Drawer",
        props,
        jsx("DrawerTrigger", { render: outline }, "Open drawer"),
        jsx(
          "DrawerContent",
          {},
          jsx(
            "DrawerHeader",
            {},
            jsx("DrawerTitle", {}, "Writing goal"),
            jsx("DrawerDescription", {}, "Set how many words you want to write each day."),
          ),
          jsx(
            "VStack",
            { grow: true, padding: 4, xstyle: expr("widths.sm") },
            jsx(
              "Field",
              {},
              jsx("FieldLabel", {}, "Words per day"),
              jsx("Input", { type: "number", defaultValue: 350 }),
            ),
          ),
          jsx(
            "DrawerFooter",
            {},
            jsx("DrawerClose", { render: outline }, "Cancel"),
            jsx("Button", {}, "Submit"),
          ),
        ),
      ),
    ),
})
