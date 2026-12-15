import type { Layers, Point, Size } from "./run"

export type TilesOptions = { tile: number; round: boolean; stagger: number }

export function tiles(options: TilesOptions, size: Size, from: Point): Layers {
  const { round, stagger } = options
  const tile = Math.max(options.tile, Math.sqrt((size.width * size.height) / 1200))
  const cells: { x: number; y: number; distance: number }[] = []
  for (let row = 0; row < Math.ceil(size.height / tile); row++) {
    for (let column = 0; column < Math.ceil(size.width / tile); column++) {
      const x = (column + 0.5) * tile
      const y = (row + 0.5) * tile
      cells.push({ x, y, distance: Math.hypot(x - from.x, y - from.y) })
    }
  }
  const farthest = Math.max(...cells.map((cell) => cell.distance), 1)
  const full = round ? tile * Math.SQRT1_2 + 0.5 : tile / 2 + 0.5
  const frame = (progress: number) => {
    let d = ""
    for (const { x, y, distance } of cells) {
      const delay = (stagger * distance) / farthest
      const r = full * Math.min(Math.max((progress - delay) / (1 - stagger), 0), 1)
      const radius = r.toFixed(1)
      const left = (x - r).toFixed(1)
      const top = (y - r).toFixed(1)
      const side = (2 * r).toFixed(1)
      d += round
        ? `M${left} ${y}a${radius} ${radius} 0 1 0 ${side} 0a${radius} ${radius} 0 1 0 -${side} 0Z`
        : `M${left} ${top}h${side}v${side}h-${side}Z`
    }
    return `path("${d}")`
  }
  return { new: { clipPath: Array.from({ length: 25 }, (_, i) => frame(i / 24)) } }
}
