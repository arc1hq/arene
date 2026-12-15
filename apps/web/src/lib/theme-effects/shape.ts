import type { Layers, Point, Size } from "./run"

export type ShapeOptions = {
  shape: "circle" | "square" | "diamond" | "hexagon" | "heart"
  softness: number
}

const outlines = {
  square: { path: "M0 0h100v100H0Z", fill: 1 },
  diamond: { path: "M50 0 100 50 50 100 0 50Z", fill: Math.SQRT1_2 },
  hexagon: { path: "M50 0 93.3 25v50L50 100 6.7 75V25Z", fill: Math.sqrt(3) / 2 },
  heart: {
    path: "M50 92C20 70 2 52 2 31 2 15 14 4 28 4c10 0 17 5 22 13 5-8 12-13 22-13 14 0 26 11 26 27 0 21-18 39-48 61Z",
    fill: 0.66,
  },
}

export function shape({ shape, softness }: ShapeOptions, size: Size, from: Point): Layers {
  const reach = Math.hypot(
    Math.max(from.x, size.width - from.x),
    Math.max(from.y, size.height - from.y),
  )
  const edge = Math.max(softness, 1)
  const outline = shape === "circle" ? undefined : outlines[shape]
  const mask = outline
    ? `url("data:image/svg+xml,${encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="${outline.path}"/></svg>`,
      )}")`
    : `radial-gradient(closest-side, #000 calc(100% - ${edge}px), transparent)`
  const end = outline ? (2 * reach) / outline.fill : 2 * (reach + edge)
  return {
    new: {
      maskImage: [mask, mask],
      maskRepeat: ["no-repeat", "no-repeat"],
      maskSize: ["0px 0px", `${end}px ${end}px`],
      maskPosition: [`${from.x}px ${from.y}px`, `${from.x - end / 2}px ${from.y - end / 2}px`],
    },
  }
}
