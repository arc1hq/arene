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
    size: choice(["default", "sm"], { fallback: "default" }),
    readOnly: toggle(),
    disabled: toggle(),
    invalid: toggle(),
  },
  code: ({ size, readOnly, disabled, invalid }) =>
    snippet(
      [
        ui("field", "Field", "FieldLabel"),
        ui(
          "number-field",
          "NumberField",
          "NumberFieldDecrement",
          "NumberFieldGroup",
          "NumberFieldIncrement",
          "NumberFieldInput",
          "NumberFieldScrubArea",
          "NumberFieldScrubAreaCursor",
        ),
        from("@/theme/widths", "widths"),
      ],
      jsx(
        "Field",
        { disabled, invalid, xstyle: expr("widths.narrow") },
        jsx(
          "NumberField",
          { defaultValue: 100, size, readOnly },
          jsx(
            "NumberFieldScrubArea",
            {},
            jsx("FieldLabel", {}, "Amount"),
            jsx("NumberFieldScrubAreaCursor"),
          ),
          jsx(
            "NumberFieldGroup",
            {},
            jsx("NumberFieldDecrement"),
            jsx("NumberFieldInput"),
            jsx("NumberFieldIncrement"),
          ),
        ),
      ),
    ),
})
