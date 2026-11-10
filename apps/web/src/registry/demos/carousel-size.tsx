import * as stylex from "@stylexjs/stylex"
import { Card, CardContent } from "@ui/base/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@ui/base/carousel"
import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { leading, text, width } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  carousel: { width: "100%", maxWidth: width.sm },
  item: { flexBasis: { default: "50%", [breakpoints.lg]: "33.333%" } },
  slide: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    aspectRatio: "1",
    fontSize: text.xl2,
    lineHeight: leading.xl2,
    fontWeight: 600,
  },
})

export default function CarouselSize() {
  return (
    <Carousel opts={{ align: "start" }} xstyle={styles.carousel}>
      <CarouselContent>
        {[1, 2, 3, 4, 5, 6, 7, 8].map((slide) => (
          <CarouselItem key={slide} xstyle={styles.item}>
            <Card>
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
