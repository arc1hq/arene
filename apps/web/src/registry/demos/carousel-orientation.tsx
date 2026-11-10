import * as stylex from "@stylexjs/stylex"
import { Card, CardContent } from "@ui/base/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@ui/base/carousel"
import { leading, space, text, width } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  carousel: {
    width: "100%",
    maxWidth: width.narrow,
    marginBlock: space.s12,
  },
  content: { height: "12.5rem" },
  item: { flexBasis: "50%" },
  slide: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
    fontSize: text.xl2,
    lineHeight: leading.xl2,
    fontWeight: 600,
  },
  card: { height: "100%" },
})

export default function CarouselOrientation() {
  return (
    <Carousel orientation="vertical" opts={{ align: "start" }} xstyle={styles.carousel}>
      <CarouselContent xstyle={styles.content}>
        {[1, 2, 3, 4, 5].map((slide) => (
          <CarouselItem key={slide} xstyle={styles.item}>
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
