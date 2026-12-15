import type { Layers, Size } from "./run"

export type WipeOptions = { angle: number; softness: number }

export function wipe({ angle, softness }: WipeOptions, size: Size): Layers {
  const edge = Math.max(softness, 1)
  const dx = Math.cos((angle * Math.PI) / 180)
  const dy = Math.sin((angle * Math.PI) / 180)
  const travel = (Math.abs(size.width * dx) + Math.abs(size.height * dy) + edge) / 2
  const box = 2 * (Math.hypot(size.width, size.height) + edge)
  const mask = `linear-gradient(${angle + 90}deg, #000 calc(50% - ${edge / 2}px), transparent calc(50% + ${edge / 2}px))`
  const at = (t: number) =>
    `${size.width / 2 + dx * t - box / 2}px ${size.height / 2 + dy * t - box / 2}px`
  return {
    new: {
      maskImage: [mask, mask],
      maskRepeat: ["no-repeat", "no-repeat"],
      maskSize: [`${box}px ${box}px`, `${box}px ${box}px`],
      maskPosition: [at(-travel), at(travel)],
    },
  }
}
