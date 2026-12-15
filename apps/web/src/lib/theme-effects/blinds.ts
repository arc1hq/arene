import type { Layers, Size } from "./run"

export type BlindsOptions = { slats: number; vertical: boolean; stagger: number }

export function blinds({ slats, vertical, stagger }: BlindsOptions, size: Size): Layers {
  const span = (vertical ? size.width : size.height) / slats
  const length = vertical ? size.height : size.width
  const frame = (progress: number) => {
    let d = ""
    for (let slat = 0; slat < slats; slat++) {
      const delay = slats > 1 ? (stagger * slat) / (slats - 1) : 0
      const open = Math.min(Math.max((progress - delay) / (1 - stagger), 0), 1)
      const a = (span * slat).toFixed(1)
      const b = (span * slat + (span + 0.5) * open).toFixed(1)
      d += vertical ? `M${a} 0H${b}V${length}H${a}Z` : `M0 ${a}V${b}H${length}V${a}Z`
    }
    return `path("${d}")`
  }
  return { new: { clipPath: Array.from({ length: 33 }, (_, i) => frame(i / 32)) } }
}
