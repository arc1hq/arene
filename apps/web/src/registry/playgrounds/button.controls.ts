import { choice, definePlayground, icon, jsx, snippet, toggle, ui } from "../../lib/playground"

export default definePlayground({
  controls: {
    variant: choice(["default", "outline", "secondary", "ghost", "destructive", "link"], {
      fallback: "default",
    }),
    size: choice(["default", "xs", "sm", "lg"], { fallback: "default" }),
    iconPosition: choice(["none", "start", "end"], { fallback: "none" }),
    loading: toggle(),
    disabled: toggle(),
  },
  code: (props, { iconPosition }) =>
    snippet(
      [
        iconPosition !== "none" && icon(iconPosition === "start" ? "Plus" : "ArrowRight"),
        ui("button", "Button"),
      ],
      jsx(
        "Button",
        props,
        iconPosition === "start" && '<PlusIcon aria-hidden="true" />',
        iconPosition === "start" ? "New project" : "Continue",
        iconPosition === "end" && '<ArrowRightIcon aria-hidden="true" />',
      ),
    ),
})
