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

const styles = `
const styles = stylex.create({
  track: { height: width.narrow },
  card: { height: "100%" },
  slide: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
    fontSize: text.xl4,
    lineHeight: leading.xl4,
    fontWeight: 600,
  },
})`

export default definePlayground({
  controls: {
    orientation: choice(["horizontal", "vertical"], { fallback: "horizontal" }),
    loop: toggle(),
  },
  code: ({ orientation, loop }) =>
    snippet(
      [
        'import * as stylex from "@stylexjs/stylex"',
        ui("card", "Card", "CardContent"),
        ui(
          "carousel",
          "Carousel",
          "CarouselContent",
          "CarouselItem",
          "CarouselNext",
          "CarouselPrevious",
        ),
        from("@/theme/tokens.stylex", "leading", "text", "width"),
        from("@/theme/widths", "widths"),
        styles,
      ],
      jsx(
        "Carousel",
        {
          orientation,
          opts: loop ? expr("{ loop: true }") : undefined,
          xstyle: expr("widths.narrow"),
        },
        jsx(
          "CarouselContent",
          { xstyle: expr("styles.track") },
          `{[1, 2, 3, 4, 5].map((slide) => (
  <CarouselItem key={slide}>
    <Card xstyle={styles.card}>
      <CardContent xstyle={styles.slide}>{slide}</CardContent>
    </Card>
  </CarouselItem>
))}`,
        ),
        "<CarouselPrevious />",
        "<CarouselNext />",
      ),
    ),
})
