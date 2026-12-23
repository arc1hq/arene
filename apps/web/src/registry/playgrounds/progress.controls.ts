import { definePlayground, expr, from, jsx, range, snippet, ui } from "../../lib/playground"

export default definePlayground({
  controls: {
    value: range({ min: 0, max: 100, step: 1, initial: 56 }),
    max: range({ min: 100, max: 200, step: 10, initial: 100, fallback: 100 }),
  },
  code: (props) =>
    snippet(
      [
        ui("progress", "Progress", "ProgressLabel", "ProgressValue"),
        from("@/theme/widths", "widths"),
      ],
      jsx(
        "Progress",
        {
          ...props,
          format: expr('{ style: "unit", unit: "megabyte" }'),
          xstyle: expr("widths.sm"),
        },
        jsx("ProgressLabel", {}, "Uploading dataset"),
        "<ProgressValue />",
      ),
    ),
})
