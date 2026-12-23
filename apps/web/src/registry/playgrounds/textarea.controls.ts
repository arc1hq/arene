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
    placeholder: text("Write a message to the lab."),
    readOnly: toggle(),
    disabled: toggle(),
    "aria-invalid": toggle(),
  },
  code: (props) =>
    snippet(
      [
        ui("label", "Label"),
        ui("stack", "VStack"),
        ui("text", "Text"),
        ui("textarea", "Textarea"),
        from("@/theme/widths", "widths"),
      ],
      jsx(
        "VStack",
        { gap: 2, xstyle: expr("widths.sm") },
        jsx("Label", { htmlFor: "message", disabled: props.disabled }, "Message"),
        jsx("Textarea", { id: "message", ...props }),
        jsx("Text", { size: "sm", tone: "muted" }, "The box grows as you type."),
      ),
    ),
})
