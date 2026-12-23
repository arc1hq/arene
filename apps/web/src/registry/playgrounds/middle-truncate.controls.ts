import { definePlayground, expr, from, jsx, range, snippet, text, ui } from "../../lib/playground"

const child = (value: string) =>
  /^$|^\s|\s$|[{}<>&]/.test(value) ? `{${JSON.stringify(value)}}` : value

export default definePlayground({
  controls: {
    children: text("packages/ui/src/base/navigation-menu.tsx"),
    end: range({ min: 1, max: 20, step: 1, initial: 8, fallback: 8 }),
  },
  code: ({ end }, { children }) =>
    snippet(
      [
        ui("middle-truncate", "MiddleTruncate"),
        ui("text", "Text"),
        from("@/theme/widths", "widths"),
      ],
      jsx(
        "Text",
        { render: expr("<p />"), size: "sm", xstyle: expr("widths.narrow") },
        jsx("MiddleTruncate", { end }, child(children)),
      ),
    ),
})
