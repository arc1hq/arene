"use client"

import { useEffect, useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { Card, CardContent } from "@ui/base/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@ui/base/carousel"
import { VStack } from "@ui/base/stack"
import { Text } from "@ui/base/text"
import { leading, text, width } from "@ui/theme/tokens.stylex"

const slides = [1, 2, 3, 4, 5]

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

export default function CarouselApiDemo() {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!api) return
    const update = () => setCurrent(api.selectedScrollSnap())
    update()
    api.on("select", update)
    return () => {
      api.off("select", update)
    }
  }, [api])

  return (
    <VStack gap={3} align="center" width="100%">
      <Carousel setApi={setApi} xstyle={styles.carousel}>
        <CarouselContent>
          {slides.map((slide) => (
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
      <Text size="sm" tone="muted" aria-live="polite">
        Slide {current + 1} of {slides.length}
      </Text>
    </VStack>
  )
}
