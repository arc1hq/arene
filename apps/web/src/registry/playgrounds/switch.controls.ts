import { choice, definePlayground, jsx, snippet, toggle, ui } from "../../lib/playground"

export default definePlayground({
  controls: {
    size: choice(["default", "sm"], { fallback: "default" }),
    defaultChecked: toggle({ initial: true }),
    disabled: toggle(),
    "aria-invalid": toggle(),
  },
  code: (props) =>
    snippet(
      [ui("label", "Label"), ui("stack", "HStack"), ui("switch", "Switch")],
      jsx(
        "HStack",
        { gap: 2, align: "center" },
        jsx("Switch", { id: "focus-mode", ...props }),
        jsx("Label", { htmlFor: "focus-mode", disabled: props.disabled }, "Focus mode"),
      ),
    ),
})
