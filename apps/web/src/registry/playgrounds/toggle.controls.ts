import { choice, definePlayground, icon, jsx, snippet, toggle, ui } from "../../lib/playground"

export default definePlayground({
  controls: {
    variant: choice(["default", "outline"], { fallback: "default", initial: "outline" }),
    size: choice(["default", "sm", "lg"], { fallback: "default" }),
    defaultPressed: toggle(),
    disabled: toggle(),
  },
  code: (props) =>
    snippet(
      [icon("BookmarkSimple"), ui("toggle", "Toggle")],
      jsx("Toggle", props, '<BookmarkSimpleIcon aria-hidden="true" />', "Bookmark"),
    ),
})
