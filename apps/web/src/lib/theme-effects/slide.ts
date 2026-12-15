import type { Layers } from "./run"

export type SlideOptions = { angle: number; mode: "cover" | "push" | "reveal" }

export function slide({ angle, mode }: SlideOptions): Layers {
  const x = Math.round(Math.cos((angle * Math.PI) / 180)) * 100
  const y = Math.round(Math.sin((angle * Math.PI) / 180)) * 100
  const enter = { translate: [`${-x}% ${-y}%`, "0% 0%"] }
  const leave = { translate: ["0% 0%", `${x}% ${y}%`] }
  if (mode === "cover") return { new: enter }
  if (mode === "reveal") return { old: leave }
  return { new: enter, old: leave }
}
