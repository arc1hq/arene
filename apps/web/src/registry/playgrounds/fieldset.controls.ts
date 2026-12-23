import {
  choice,
  definePlayground,
  expr,
  from,
  jsx,
  range,
  snippet,
  toggle,
  ui,
} from "../../lib/playground"

const field = (label: string, placeholder: string) =>
  jsx("Field", {}, jsx("FieldLabel", {}, label), jsx("Input", { placeholder }))

export default definePlayground({
  controls: {
    variant: choice(["legend", "label"], { fallback: "legend" }),
    gap: range({ min: 0, max: 6, step: 1, initial: 4, fallback: 4 }),
    disabled: toggle(),
  },
  code: ({ variant, ...props }) =>
    snippet(
      [
        ui("field", "Field", "FieldLabel"),
        ui("fieldset", "Fieldset", "FieldsetLegend"),
        ui("input", "Input"),
        from("@/theme/widths", "widths"),
      ],
      jsx(
        "Fieldset",
        { ...props, xstyle: expr("widths.xs") },
        jsx("FieldsetLegend", { variant }, "Personal information"),
        field("First name", "Emmy"),
        field("Last name", "Noether"),
      ),
    ),
})
