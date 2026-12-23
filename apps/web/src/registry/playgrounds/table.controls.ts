import { choice, definePlayground, expr, jsx, snippet, toggle, ui } from "../../lib/playground"

const builds = `
const builds = [
  { build: "b-4821", status: "Ready", branch: "main", duration: "1m 42s" },
  { build: "b-4820", status: "Building", branch: "fix/focus-ring", duration: "2m 05s" },
  { build: "b-4819", status: "Failed", branch: "feat/calendar", duration: "0m 38s" },
]`

export default definePlayground({
  controls: {
    align: choice(["start", "center", "end"], { initial: "end", fallback: "start" }),
    selected: toggle({ initial: true }),
  },
  code: ({ align, selected }) =>
    snippet(
      [
        ui(
          "table",
          "Table",
          "TableBody",
          "TableCell",
          "TableFooter",
          "TableHead",
          "TableHeader",
          "TableRow",
        ),
        builds,
      ],
      jsx(
        "Table",
        {},
        jsx(
          "TableHeader",
          {},
          jsx(
            "TableRow",
            {},
            jsx("TableHead", {}, "Build"),
            jsx("TableHead", {}, "Status"),
            jsx("TableHead", {}, "Branch"),
            jsx("TableHead", { align }, "Duration"),
          ),
        ),
        jsx(
          "TableBody",
          {},
          "{builds.map((row) => (",
          jsx(
            "TableRow",
            {
              key: expr("row.build"),
              selected: selected && expr('row.status === "Building"'),
            },
            jsx("TableHead", {}, "{row.build}"),
            jsx("TableCell", {}, "{row.status}"),
            jsx("TableCell", {}, "{row.branch}"),
            jsx("TableCell", { align }, "{row.duration}"),
          ).replace(/^/gm, "  "),
          "))}",
        ),
        jsx(
          "TableFooter",
          {},
          jsx(
            "TableRow",
            {},
            jsx("TableCell", { colSpan: 3 }, "Total"),
            jsx("TableCell", { align }, "4m 25s"),
          ),
        ),
      ),
    ),
})
