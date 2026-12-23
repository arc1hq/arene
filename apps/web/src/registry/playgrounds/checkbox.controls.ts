import { definePlayground, jsx, snippet, toggle, ui } from "../../lib/playground"

export default definePlayground({
  controls: {
    defaultChecked: toggle({ initial: true }),
    indeterminate: toggle(),
    disabled: toggle(),
    "aria-invalid": toggle(),
  },
  code: (props) =>
    snippet(
      [ui("checkbox", "Checkbox"), ui("label", "Label"), ui("stack", "HStack")],
      jsx(
        "HStack",
        { gap: 2, align: "center" },
        jsx("Checkbox", { id: "usage-policy", ...props }),
        jsx(
          "Label",
          { htmlFor: "usage-policy", disabled: props.disabled },
          "Agree to the usage policy",
        ),
      ),
    ),
})
