import {
  choice,
  definePlayground,
  expr,
  from,
  icon,
  jsx,
  snippet,
  toggle,
  ui,
} from "../../lib/playground"

const lines = {
  none: ["CheckCircle", "Ran npx vitest run", "All 24 tests passed."],
  running: ["Spinner", "Running npx vitest run", "18 of 24 tests done."],
  error: ["WarningCircle", "Error running npx vitest run", "1 of 24 tests failed."],
  pending: ["Circle", "Run npx vitest run", "Starts after the type check."],
} as const

export default definePlayground({
  controls: {
    status: choice(["none", "running", "error", "pending"], { fallback: "none" }),
    defaultOpen: toggle({ initial: true }),
  },
  code: ({ status, defaultOpen }, values) => {
    const [glyph, title, detail] = lines[values.status]
    return snippet(
      [
        glyph !== "Spinner" && icon(glyph),
        glyph === "Spinner" && ui("spinner", "Spinner"),
        ui(
          "trace",
          "Trace",
          "TraceCollapsible",
          "TraceCollapsibleContent",
          "TraceCollapsibleTrigger",
          "TraceIcon",
          "TraceLine",
          "TraceTitle",
        ),
        from("@/theme/widths", "widths"),
      ],
      jsx(
        "Trace",
        { xstyle: expr("widths.xs") },
        jsx(
          "TraceCollapsible",
          { defaultOpen },
          jsx(
            "TraceCollapsibleTrigger",
            {},
            jsx(
              "TraceLine",
              { status },
              jsx("TraceIcon", {}, glyph === "Spinner" ? "<Spinner />" : `<${glyph}Icon />`),
              jsx("TraceTitle", {}, title),
            ),
          ),
          jsx("TraceCollapsibleContent", {}, detail),
        ),
      ),
    )
  },
})
