import {
  choice,
  definePlayground,
  expr,
  icon,
  jsx,
  range,
  snippet,
  toggle,
  ui,
} from "../../lib/playground"

const items = [
  ["bold", "TextB"],
  ["italic", "TextItalic"],
  ["underline", "TextUnderline"],
] as const

export default definePlayground({
  controls: {
    variant: choice(["default", "outline"], { fallback: "default", initial: "outline" }),
    size: choice(["default", "sm", "lg"], { fallback: "default" }),
    orientation: choice(["horizontal", "vertical"], { fallback: "horizontal" }),
    spacing: range({ min: 0, max: 4, step: 1, initial: 2, fallback: 2 }),
    multiple: toggle(),
    disabled: toggle(),
  },
  code: (props, { multiple }) =>
    snippet(
      [
        ...items.map(([, name]) => icon(name)),
        ui("toggle-group", "ToggleGroup", "ToggleGroupItem"),
      ],
      jsx(
        "ToggleGroup",
        {
          "aria-label": "Formatting",
          ...props,
          defaultValue: expr(multiple ? '["bold", "italic"]' : '["bold"]'),
        },
        ...items.map(([value, name]) =>
          jsx(
            "ToggleGroupItem",
            { value, "aria-label": `Toggle ${value}` },
            `<${name}Icon aria-hidden="true" />`,
          ),
        ),
      ),
    ),
})
