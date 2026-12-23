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

export default definePlayground({
  controls: {
    orientation: choice(["horizontal", "vertical"], { fallback: "horizontal" }),
    disabled: toggle(),
    "aria-invalid": toggle(),
  },
  code: (props) =>
    snippet(
      [ui("slider", "Slider"), from("@/theme/widths", "widths")],
      jsx("Slider", {
        "aria-label": "Volume",
        defaultValue: expr("[75]"),
        ...props,
        xstyle: expr("widths.xs"),
      }),
    ),
})
