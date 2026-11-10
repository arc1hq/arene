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

const styles = stylex.create({
  carousel: { width: "100%", maxWidth: width.narrow },
  slide: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    aspectRatio: "1",
    fontSize: text.xl4,
    lineHeight: leading.xl4,
    fontWeight: 600,
  },
})

export default function CarouselDemo() {
  return (
    <Carousel xstyle={styles.carousel}>
      <CarouselContent>
        {[1, 2, 3, 4, 5].map((slide) => (
          <CarouselItem key={slide}>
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
