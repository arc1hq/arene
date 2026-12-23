import {
  choice,
  definePlayground,
  expr,
  from,
  jsx,
  snippet,
  text,
  toggle,
  ui,
} from "../../lib/playground"

export default definePlayground({
  controls: {
    size: choice(["default", "sm"], { fallback: "default" }),
    placeholder: text("sk-..."),
    readOnly: toggle(),
    disabled: toggle(),
    "aria-invalid": toggle(),
  },
  code: (props) =>
    snippet(
      [
        ui("input", "Input"),
        ui("label", "Label"),
        ui("stack", "VStack"),
        ui("text", "Text"),
        from("@/theme/widths", "widths"),
      ],
      jsx(
        "VStack",
        { gap: 2, xstyle: expr("widths.xs") },
        jsx("Label", { htmlFor: "api-key", disabled: props.disabled }, "API key"),
        jsx("Input", { id: "api-key", type: "password", ...props }),
        jsx("Text", { size: "sm", tone: "muted" }, "Encrypted at rest. Rotate it any time."),
      ),
    ),
})
