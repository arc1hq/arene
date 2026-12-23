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
    defaultValue: choice(["celsius", "kelvin", "fahrenheit"], { initial: "kelvin" }),
    disabled: toggle(),
    "aria-invalid": toggle(),
  },
  code: ({ defaultValue, disabled, "aria-invalid": invalid }) => {
    const item = (value: string, label: string) =>
      jsx(
        "HStack",
        { gap: 3, align: "center" },
        jsx("RadioGroupItem", { value, id: value, "aria-invalid": invalid }),
        jsx("Label", { htmlFor: value, disabled }, label),
      )
    return snippet(
      [
        ui("label", "Label"),
        ui("radio-group", "RadioGroup", "RadioGroupItem"),
        ui("stack", "HStack"),
        from("@/theme/widths", "widths"),
      ],
      jsx(
        "RadioGroup",
        {
          "aria-label": "Temperature scale",
          defaultValue,
          disabled,
          xstyle: expr("widths.narrow"),
        },
        item("celsius", "Celsius"),
        item("kelvin", "Kelvin"),
        item("fahrenheit", "Fahrenheit"),
      ),
    )
  },
})
