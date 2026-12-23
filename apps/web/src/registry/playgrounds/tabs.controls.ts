import {
  choice,
  definePlayground,
  expr,
  from,
  jsx,
  snippet,
  toggle,
  ui,
} from "../../lib/playground"

const panels = [
  ["overview", "Overview", "12 builds ran today, and 2 are waiting for review."],
  ["analytics", "Analytics", "The median build fell from 94 to 71 seconds."],
  ["reports", "Reports", "5 reports are ready to download."],
] as const

export default definePlayground({
  controls: {
    orientation: choice(["horizontal", "vertical"], { fallback: "horizontal" }),
    variant: choice(["default", "line"], { fallback: "default" }),
    disabled: toggle(),
  },
  code: ({ orientation, variant, disabled }) =>
    snippet(
      [
        ui("tabs", "Tabs", "TabsContent", "TabsList", "TabsTrigger"),
        ui("text", "textStyles"),
        from("@/theme/widths", "widths"),
      ],
      jsx(
        "Tabs",
        { defaultValue: "overview", orientation, xstyle: expr("widths.sm") },
        jsx(
          "TabsList",
          { variant },
          ...panels.map(([value, label]) =>
            jsx(
              "TabsTrigger",
              { value, disabled: value === "reports" ? disabled : undefined },
              label,
            ),
          ),
        ),
        ...panels.map(([value, , content]) =>
          jsx("TabsContent", { value, xstyle: expr("textStyles.tones.muted") }, content),
        ),
      ),
    ),
})
