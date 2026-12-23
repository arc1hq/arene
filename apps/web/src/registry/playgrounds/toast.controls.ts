import {
  choice,
  definePlayground,
  expr,
  jsx,
  snippet,
  text,
  toggle,
  ui,
} from "../../lib/playground"

const undo = `    actionProps: {
      children: "Undo",
      onClick() {
        toast.close(id)
      },
    },`

export default definePlayground({
  controls: {
    type: choice(["none", "success", "info", "warning", "error", "loading"], { fallback: "none" }),
    title: text("Page published"),
    description: text("Today at 9:41 AM"),
    actionProps: toggle({ initial: true }),
  },
  code: ({ type }, { title, description, actionProps }) =>
    snippet(
      [ui("button", "Button"), ui("toast", "toast")],
      jsx("Button", { variant: "outline", onClick: expr("showToast") }, "Show toast"),
      [
        "function showToast() {",
        actionProps ? "  const id = toast.add({" : "  toast.add({",
        type && `    type: ${JSON.stringify(type)},`,
        title && `    title: ${JSON.stringify(title)},`,
        description && `    description: ${JSON.stringify(description)},`,
        actionProps && undo,
        "  })",
        "}",
      ],
    ),
})
