import { choice, definePlayground, icon, jsx, snippet, ui } from "../../lib/playground"

const actions = [
  ["Archive", "Archive"],
  ["Mark as read", "EnvelopeOpen"],
  ["Snooze", "Clock"],
  ["Delete", "Trash"],
] as const

export default definePlayground({
  controls: {
    orientation: choice(["horizontal", "vertical"], { fallback: "horizontal" }),
    variant: choice(["default", "outline", "secondary", "ghost", "destructive"], {
      fallback: "default",
      initial: "outline",
    }),
    size: choice(["icon", "icon-xs", "icon-sm", "icon-lg"]),
  },
  code: ({ orientation, ...button }, { variant }) =>
    snippet(
      [
        ...actions.map(([, name]) => icon(name)),
        ui("button", "Button"),
        ui("button-group", "ButtonGroup", variant !== "outline" && "ButtonGroupSeparator"),
      ],
      jsx(
        "ButtonGroup",
        { orientation, "aria-label": "Message actions" },
        ...actions.flatMap(([label, name], index) => [
          index > 0 && variant !== "outline" && "<ButtonGroupSeparator />",
          jsx("Button", { ...button, "aria-label": label }, `<${name}Icon aria-hidden="true" />`),
        ]),
      ),
    ),
})
