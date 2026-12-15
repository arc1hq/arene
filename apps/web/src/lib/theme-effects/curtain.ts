import type { Layers } from "./run"

export type CurtainOptions = { vertical: boolean; close: boolean }

export function curtain({ vertical, close }: CurtainOptions): Layers {
  const shut = vertical ? "inset(0% 50% 0% 50%)" : "inset(50% 0% 50% 0%)"
  const open = "inset(0% 0% 0% 0%)"
  return close ? { old: { clipPath: [open, shut] } } : { new: { clipPath: [shut, open] } }
}
