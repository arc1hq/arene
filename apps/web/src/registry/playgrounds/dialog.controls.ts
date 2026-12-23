import { choice, definePlayground, expr, jsx, snippet, toggle, ui } from "../../lib/playground"

const outline = expr('<Button variant="outline" />')

export default definePlayground({
  controls: {
    size: choice(["sm", "default", "lg", "xl"], { fallback: "default" }),
    showCloseButton: toggle({ fallback: true }),
  },
  code: (props) =>
    snippet(
      [
        ui("button", "Button"),
        ui(
          "dialog",
          "Dialog",
          "DialogClose",
          "DialogContent",
          "DialogDescription",
          "DialogFooter",
          "DialogHeader",
          "DialogTitle",
          "DialogTrigger",
        ),
        ui("input", "Input"),
      ],
      jsx(
        "Dialog",
        {},
        jsx("DialogTrigger", { render: outline }, "Invite people"),
        jsx(
          "DialogContent",
          props,
          jsx(
            "DialogHeader",
            {},
            jsx("DialogTitle", {}, "Invite to project"),
            jsx("DialogDescription", {}, "Send this link to anyone who should join as a viewer."),
          ),
          jsx("Input", {
            readOnly: true,
            "aria-label": "Invite link",
            defaultValue: "https://example.com/invite/9f3a12",
          }),
          jsx(
            "DialogFooter",
            {},
            jsx("DialogClose", { render: outline }, "Cancel"),
            jsx("Button", {}, "Copy link"),
          ),
        ),
      ),
    ),
})
