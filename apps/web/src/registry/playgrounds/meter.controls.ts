import { definePlayground, expr, from, jsx, range, snippet, ui } from "../../lib/playground"

export default definePlayground({
  controls: {
    value: range({ min: 0, max: 100, step: 1, initial: 24 }),
    min: range({ min: 0, max: 50, step: 5, initial: 0, fallback: 0 }),
    max: range({ min: 100, max: 200, step: 10, initial: 100, fallback: 100 }),
  },
  code: (props) =>
    snippet(
      [ui("meter", "Meter", "MeterLabel", "MeterValue"), from("@/theme/widths", "widths")],
      jsx(
        "Meter",
        { ...props, xstyle: expr("widths.xs") },
        jsx("MeterLabel", {}, "Storage Used"),
        "<MeterValue />",
      ),
    ),
})
