import { choice, definePlayground, expr, from, jsx, snippet, ui } from "../../lib/playground"

export default definePlayground({
  controls: {
    variant: choice(["default", "secondary", "outline", "ghost", "destructive"], {
      fallback: "default",
    }),
    align: choice(["start", "end"], { fallback: "start" }),
    side: choice(["top", "bottom"], { fallback: "bottom" }),
  },
  code: ({ variant, align, side }) =>
    snippet(
      [
        ui("bubble", "Bubble", "BubbleContent", "BubbleReactions"),
        ui("stack", "VStack"),
        from("@/theme/widths", "widths"),
      ],
      jsx(
        "VStack",
        { xstyle: expr("widths.sm") },
        jsx(
          "Bubble",
          { variant, align },
          jsx("BubbleContent", {}, "This deletes the old fixtures. Run it?"),
          jsx(
            "BubbleReactions",
            { side, role: "img", "aria-label": "Reaction: thumbs up" },
            "<span>👍</span>",
          ),
        ),
      ),
    ),
})
