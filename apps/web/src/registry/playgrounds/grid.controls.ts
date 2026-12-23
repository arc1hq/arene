import { choice, definePlayground, expr, from, jsx, snippet, ui } from "../../lib/playground"

const environments = [
  ["Production", "All services operational"],
  ["Preview", "Ready for review"],
  ["Staging", "Deploying now"],
  ["Development", "Updated an hour ago"],
] as const

export default definePlayground({
  controls: {
    columns: choice(["1", "2", "3"], {
      initial: "2",
      fallback: "1",
      when: ({ minWidth }) => minWidth === "none",
    }),
    minWidth: choice(["none", "narrow", "xs"], { fallback: "none" }),
    gap: choice(
      ["0", "0.5", "1", "1.5", "2", "2.5", "3", "3.5", "4", "5", "6", "8", "10", "12", "16", "24"],
      { initial: "6" },
    ),
  },
  code: ({ columns, minWidth }, { gap }) =>
    snippet(
      [
        ui("grid", "Grid"),
        ui("heading", "Heading"),
        ui("stack", "VStack"),
        ui("text", "Text"),
        from("@/theme/widths", "widths"),
      ],
      jsx(
        "Grid",
        {
          columns: columns && expr(columns),
          minWidth,
          gap: expr(gap),
          xstyle: expr("widths.xl3"),
        },
        ...environments.map(([name, status]) =>
          jsx(
            "VStack",
            { gap: 1 },
            jsx("Heading", {}, name),
            jsx("Text", { tone: "muted" }, status),
          ),
        ),
      ),
    ),
})
