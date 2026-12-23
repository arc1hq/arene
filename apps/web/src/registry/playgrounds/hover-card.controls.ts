import { choice, definePlayground, expr, jsx, range, snippet, ui } from "../../lib/playground"

export default definePlayground({
  controls: {
    side: choice(["top", "bottom", "left", "right"], { fallback: "bottom" }),
    align: choice(["start", "center", "end"], { fallback: "center" }),
    sideOffset: range({ min: 0, max: 24, step: 1, initial: 4, fallback: 4 }),
    alignOffset: range({ min: -24, max: 24, step: 1, initial: 0, fallback: 0 }),
  },
  code: (props) =>
    snippet(
      [
        ui("avatar", "Avatar", "AvatarFallback", "AvatarImage"),
        ui("button", "Button"),
        ui("hover-card", "HoverCard", "HoverCardContent", "HoverCardTrigger"),
        ui("stack", "HStack", "VStack"),
        ui("text", "Text"),
      ],
      jsx(
        "HoverCard",
        {},
        jsx(
          "HoverCardTrigger",
          { delay: 200, closeDelay: 100, render: expr('<Button variant="link" />') },
          "@arc1hq",
        ),
        jsx(
          "HoverCardContent",
          props,
          jsx(
            "HStack",
            { gap: 3 },
            jsx(
              "Avatar",
              {},
              jsx("AvatarImage", { src: "https://github.com/arc1hq.png", alt: "@arc1hq" }),
              jsx("AvatarFallback", {}, "A1"),
            ),
            jsx(
              "VStack",
              { gap: 0.5 },
              jsx("Text", { weight: "semibold" }, "@arc1hq"),
              jsx(
                "span",
                {},
                "The team behind arene, a React design system on Base UI and StyleX.",
              ),
              jsx("Text", { size: "xs", tone: "muted" }, "github.com/arc1hq"),
            ),
          ),
        ),
      ),
    ),
})
