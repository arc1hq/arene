import type { Vec } from "./contract"

export type SpringConfig = { stiffness: number; damping: number; mass?: number }

export type Spring = { x: number; v: number }

export const TICK = 1 / 240

export function seeded(seed: number) {
  let a = seed >>> 0
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  return {
    next,
    range: (min: number, max: number) => min + next() * (max - min),
    sign: () => (next() < 0.5 ? -1 : 1),
  }
}

export type Rng = ReturnType<typeof seeded>

export const spring = (x: number): Spring => ({ x, v: 0 })

export const critical = (stiffness: number): SpringConfig => ({
  stiffness,
  damping: 2 * Math.sqrt(stiffness),
})

export function stepSpring(s: Spring, target: number, cfg: SpringConfig, dt: number) {
  const m = cfg.mass ?? 1
  s.v += ((-cfg.stiffness * (s.x - target) - cfg.damping * s.v) / m) * dt
  s.x += s.v * dt
}

export function springProgress(elapsed: number, cfg: SpringConfig) {
  if (elapsed <= 0) return 0
  const m = cfg.mass ?? 1
  const w0 = Math.sqrt(cfg.stiffness / m)
  const zeta = cfg.damping / (2 * Math.sqrt(cfg.stiffness * m))
  if (zeta < 1) {
    const wd = w0 * Math.sqrt(1 - zeta * zeta)
    const decay = Math.exp(-zeta * w0 * elapsed)
    return 1 - decay * (Math.cos(wd * elapsed) + ((zeta * w0) / wd) * Math.sin(wd * elapsed))
  }
  if (zeta === 1) return 1 - Math.exp(-w0 * elapsed) * (1 + w0 * elapsed)
  const root = Math.sqrt(zeta * zeta - 1)
  const r1 = -w0 * (zeta - root)
  const r2 = -w0 * (zeta + root)
  return 1 - (r2 * Math.exp(r1 * elapsed) - r1 * Math.exp(r2 * elapsed)) / (r2 - r1)
}

export const clamp = (v: number, min = 0, max = 1) => Math.max(min, Math.min(max, v))

export const minJerk = (u: number) => {
  const x = clamp(u)
  return x * x * x * (10 + x * (-15 + 6 * x))
}

export const arrive = (u: number) => {
  const x = clamp(u)
  return x * x * (10 + x * (-20 + x * (15 - 4 * x)))
}

export const smooth = (edge0: number, edge1: number, v: number) =>
  minJerk((v - edge0) / (edge1 - edge0))

export const distance = (a: Vec, b: Vec) => Math.hypot(b.x - a.x, b.y - a.y)

export const nearestAngle = (from: number, to: number) =>
  from + ((((to - from) % 360) + 540) % 360) - 180
