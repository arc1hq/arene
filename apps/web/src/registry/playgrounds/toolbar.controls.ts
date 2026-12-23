import {
  choice,
  definePlayground,
  expr,
  icon,
  jsx,
  snippet,
  toggle,
  ui,
} from "../../lib/playground"

export default definePlayground({
  controls: {
    orientation: choice(["horizontal", "vertical"], { fallback: "horizontal" }),
    disabled: toggle(),
  },
  code: (props) =>
    snippet(
      [
        icon("TextAlignLeft"),
        icon("TextAlignRight"),
        ui("toggle-group", "ToggleGroup"),
        ui(
          "toolbar",
          "Toolbar",
          "ToolbarButton",
          "ToolbarGroup",
          "ToolbarSeparator",
          "ToolbarToggle",
        ),
      ],
      jsx(
        "Toolbar",
        { ...props, "aria-label": "Formatting" },
        jsx(
          "ToggleGroup",
          {
            "aria-label": "Alignment",
            orientation: props.orientation,
            defaultValue: expr('["left"]'),
            spacing: 0,
          },
          ...["left", "right"].map((value) =>
            jsx(
              "ToolbarToggle",
              { value, "aria-label": `Align ${value}` },
              `<TextAlign${value === "left" ? "Left" : "Right"}Icon aria-hidden="true" />`,
            ),
          ),
        ),
        "<ToolbarSeparator />",
        jsx(
          "ToolbarGroup",
          { "aria-label": "Numerical format" },
          jsx("ToolbarButton", { "aria-label": "Format as currency" }, "$"),
          jsx("ToolbarButton", { "aria-label": "Format as percent" }, "%"),
        ),
      ),
    ),
})
