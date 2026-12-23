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
    orientation: choice(["vertical", "horizontal", "responsive"], { fallback: "vertical" }),
    disabled: toggle(),
    invalid: toggle(),
  },
  code: (props, { orientation, invalid }) =>
    snippet(
      [
        ui(
          "field",
          "Field",
          "FieldContent",
          "FieldDescription",
          invalid && "FieldError",
          "FieldGroup",
          "FieldLabel",
          orientation !== "vertical" && "fieldStyles",
        ),
        ui("input", "Input"),
        from("@/theme/widths", "widths"),
      ],
      jsx(
        "FieldGroup",
        { xstyle: expr("widths.lg") },
        jsx(
          "Field",
          props,
          jsx(
            "FieldContent",
            {},
            jsx("FieldLabel", {}, "Username"),
            jsx("FieldDescription", {}, "Shown on every notebook entry you write."),
            invalid && jsx("FieldError", {}, "That username is taken."),
          ),
          jsx("Input", {
            defaultValue: "ada",
            xstyle: orientation === "vertical" ? undefined : expr("fieldStyles.control"),
          }),
        ),
      ),
    ),
})
