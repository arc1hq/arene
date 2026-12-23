import { choice, definePlayground, expr, jsx, range, snippet, ui } from "../../lib/playground"

const field = (label: string, value: string) =>
  jsx("Field", {}, jsx("FieldLabel", {}, label), jsx("Input", { defaultValue: value }))

export default definePlayground({
  controls: {
    side: choice(["top", "bottom", "left", "right"], { fallback: "bottom" }),
    align: choice(["start", "center", "end"], { fallback: "center" }),
    sideOffset: range({ min: 0, max: 24, step: 1, initial: 4, fallback: 4 }),
    alignOffset: range({ min: -24, max: 24, step: 1, initial: 0, fallback: 0 }),
  },
  code: (props) =>
    snippet(
      [
        ui("button", "Button"),
        ui("field", "Field", "FieldGroup", "FieldLabel"),
        ui("input", "Input"),
        ui(
          "popover",
          "Popover",
          "PopoverContent",
          "PopoverDescription",
          "PopoverHeader",
          "PopoverTitle",
          "PopoverTrigger",
        ),
      ],
      jsx(
        "Popover",
        {},
        jsx("PopoverTrigger", { render: expr('<Button variant="outline" />') }, "Open popover"),
        jsx(
          "PopoverContent",
          props,
          jsx(
            "PopoverHeader",
            {},
            jsx("PopoverTitle", {}, "Dimensions"),
            jsx("PopoverDescription", {}, "Set the size of the selected frame."),
          ),
          jsx("FieldGroup", { gap: 3 }, field("Width", "100%"), field("Height", "auto")),
        ),
      ),
    ),
})
