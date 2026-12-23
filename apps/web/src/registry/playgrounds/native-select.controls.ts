import { choice, definePlayground, jsx, snippet, toggle, ui } from "../../lib/playground"

const option = (value: string, label: string, disabled?: boolean) =>
  jsx("NativeSelectOption", { value, disabled }, label)

export default definePlayground({
  controls: {
    size: choice(["default", "sm"], { fallback: "default" }),
    readOnly: toggle(),
    disabled: toggle(),
    "aria-invalid": toggle(),
  },
  code: (props) =>
    snippet(
      [ui("native-select", "NativeSelect", "NativeSelectOption")],
      jsx(
        "NativeSelect",
        { "aria-label": "Status", defaultValue: "", ...props },
        option("", "Select a status", true),
        option("todo", "Todo"),
        option("in-progress", "In progress"),
        option("done", "Done"),
        option("cancelled", "Cancelled"),
      ),
    ),
})
