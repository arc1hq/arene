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

export default definePlayground({
  controls: {
    variant: choice(["default", "muted"], { fallback: "default" }),
    external: toggle(),
  },
  code: (props, { external }) =>
    snippet(
      [ui("link", "Link"), ui("text", "Text"), from("@/theme/widths", "widths")],
      jsx(
        "Text",
        { size: "sm", xstyle: expr("widths.sm"), render: expr("<p />") },
        external
          ? 'Each part wraps a primitive. See{" "}'
          : 'Every component reads its colours from the token layer. See{" "}',
        `${jsx(
          "Link",
          { href: external ? "https://base-ui.com" : "/docs/theming", ...props },
          external ? "Base UI" : "Theming",
        )}{" "}`,
        external ? "for the props it takes." : "to change them for the whole app.",
      ),
    ),
})
