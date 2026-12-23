import * as stylex from "@stylexjs/stylex"
import { Card, CardContent } from "@ui/base/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@ui/base/carousel"
import { leading, text, width } from "@ui/theme/tokens.stylex"
import { widths } from "@ui/theme/widths"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./carousel.controls"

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
})

export default function CarouselPlayground({
  orientation,
  loop,
}: PlaygroundValues<typeof controls>) {
  return (
    <Carousel
      orientation={orientation}
      opts={loop ? { loop: true } : undefined}
      xstyle={widths.narrow}
    >
      <CarouselContent xstyle={styles.track}>
        {[1, 2, 3, 4, 5].map((slide) => (
          <CarouselItem key={slide}>
            <Card xstyle={styles.card}>
              <CardContent xstyle={styles.slide}>{slide}</CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  )
}
