import { choice, definePlayground, expr, jsx, snippet, ui } from "../../lib/playground"

export default definePlayground({
  controls: {
    level: choice(["1", "2", "3", "4", "5", "6"], { fallback: "2" }),
    size: choice(["none", "sm", "base", "lg", "xl2", "xl3", "xl4"], { fallback: "none" }),
    weight: choice(["normal", "medium", "semibold", "bold"], { fallback: "semibold" }),
  },
  code: ({ level, ...props }) =>
    snippet(
      [ui("heading", "Heading"), ui("stack", "VStack"), ui("text", "Text")],
      jsx(
        "VStack",
        { gap: 3 },
        jsx("Heading", { level: level && expr(level), ...props }, "Project settings"),
        jsx("Text", { tone: "muted" }, "Manage your project and its members."),
      ),
    ),
})
