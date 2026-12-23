import { choice, definePlayground, expr, jsx, snippet, toggle, ui } from "../../lib/playground"

const outline = expr('<Button variant="outline" />')

const field = (label: string, value: string) =>
  jsx("Field", {}, jsx("FieldLabel", {}, label), jsx("Input", { defaultValue: value }))

export default definePlayground({
  controls: {
    side: choice(["top", "right", "bottom", "left"], { fallback: "right" }),
    showCloseButton: toggle({ fallback: true }),
  },
  code: (props) =>
    snippet(
      [
        ui("button", "Button"),
        ui("field", "Field", "FieldGroup", "FieldLabel"),
        ui("input", "Input"),
        ui(
          "sheet",
          "Sheet",
          "SheetClose",
          "SheetContent",
          "SheetDescription",
          "SheetFooter",
          "SheetHeader",
          "SheetTitle",
          "SheetTrigger",
        ),
        ui("stack", "VStack"),
      ],
      jsx(
        "Sheet",
        {},
        jsx("SheetTrigger", { render: outline }, "Edit profile"),
        jsx(
          "SheetContent",
          props,
          jsx(
            "SheetHeader",
            {},
            jsx("SheetTitle", {}, "Profile"),
            jsx("SheetDescription", {}, "Update your name and username, then save."),
          ),
          jsx(
            "VStack",
            { grow: true, paddingInline: 4 },
            jsx(
              "FieldGroup",
              { gap: 6 },
              field("Name", "Ada Lovelace"),
              field("Username", "@lovelace"),
            ),
          ),
          jsx(
            "SheetFooter",
            {},
            jsx("Button", { type: "submit" }, "Save changes"),
            jsx("SheetClose", { render: outline }, "Close"),
          ),
        ),
      ),
    ),
})
