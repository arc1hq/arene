import type { Layers, Point, Size } from "./run"

export type ClockOptions = { blades: number; clockwise: boolean }

export function clock({ blades, clockwise }: ClockOptions, size: Size, from: Point): Layers {
  const radius =
    1.5 * Math.hypot(Math.max(from.x, size.width - from.x), Math.max(from.y, size.height - from.y))
  const share = ((clockwise ? 1 : -1) * 2 * Math.PI) / blades
  const arc = 12
  const frame = (progress: number) => {
    let d = ""
    for (let blade = 0; blade < blades; blade++) {
      const start = -Math.PI / 2 + Math.abs(share) * blade
      d += `M${from.x} ${from.y}`
      for (let step = 0; step <= arc; step++) {
        const turn = start + (share * progress * step) / arc
        d += `L${(from.x + radius * Math.cos(turn)).toFixed(1)} ${(from.y + radius * Math.sin(turn)).toFixed(1)}`
      }
      d += "Z"
    }
    return `path("${d}")`
  }
  return { new: { clipPath: Array.from({ length: 33 }, (_, i) => frame(i / 32)) } }
}
