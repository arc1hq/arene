import { CURSORS, type CursorId, type Gesture, type Rect, type Vec } from "./contract"
import { clamp, distance, minJerk, type Rng } from "./engine"

type Move = { t0: number; t1: number; ease: (u: number) => number; points: Vec[]; lens: number[] }

type Sway = [number, number, number, number]

export type Track = {
  home: Vec
  sway: Sway
  moves: Move[]
  downs: [number, number][]
  cheers: number[]
}

const FITTS = { a: 0.22, b: 0.13, w: 36 }
const SAMPLES = 18
const RELEASE_SETTLE = 0.1

const glide = (u: number) => minJerk(1 - (1 - u) ** 1.3)

const fitts = (d: number) => FITTS.a + FITTS.b * Math.log2(d / FITTS.w + 1)

function sample(points: Vec[]) {
  const ext = [points[0]!, ...points, points.at(-1)!]
  const out: Vec[] = []
  for (let i = 1; i < ext.length - 2; i++) {
    const [p0, p1, p2, p3] = [ext[i - 1]!, ext[i]!, ext[i + 1]!, ext[i + 2]!]
    for (let k = 0; k < SAMPLES; k++) {
      const u = k / SAMPLES
      const u2 = u * u
      const u3 = u2 * u
      const f = (a: number, b: number, c: number, d: number) =>
        0.5 *
        (2 * b + (-a + c) * u + (2 * a - 5 * b + 4 * c - d) * u2 + (-a + 3 * b - 3 * c + d) * u3)
      out.push({ x: f(p0.x, p1.x, p2.x, p3.x), y: f(p0.y, p1.y, p2.y, p3.y) })
    }
  }
  out.push(points.at(-1)!)
  const lens = [0]
  for (let i = 1; i < out.length; i++) lens.push(lens[i - 1]! + distance(out[i - 1]!, out[i]!))
  return { points: out, lens }
}

function along(move: Move, s: number): Vec {
  const total = move.lens.at(-1)!
  if (total === 0) return move.points[0]!
  const target = s * total
  let lo = 0
  let hi = move.lens.length - 1
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1
    if (move.lens[mid]! < target) lo = mid
    else hi = mid
  }
  const span = move.lens[hi]! - move.lens[lo]! || 1
  const k = (target - move.lens[lo]!) / span
  const a = move.points[lo]!
  const b = move.points[hi]!
  return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k }
}

export function tipTarget(track: Track, t: number): Vec {
  let base = track.home
  let idleSince = 0
  for (const move of track.moves) {
    if (t < move.t0) break
    if (t < move.t1) return along(move, move.ease(clamp((t - move.t0) / (move.t1 - move.t0))))
    base = move.points.at(-1)!
    idleSince = move.t1
  }
  for (const [d0, d1] of track.downs) if (t >= d0 && t <= d1 + RELEASE_SETTLE) return base
  const ramp = clamp((t - idleSince - 0.35) / 0.6)
  const [a, b, c, d] = track.sway
  return {
    x: base.x + ramp * (1.6 * Math.sin(t * 2.1 + a) + 0.8 * Math.sin(t * 4.7 + b)),
    y: base.y + ramp * (1.3 * Math.sin(t * 1.7 + c) + 0.7 * Math.sin(t * 3.9 + d)),
  }
}

export const isDown = (track: Track, t: number) => track.downs.some(([d0, d1]) => t >= d0 && t < d1)

export class Actor {
  readonly id: CursorId
  readonly track: Track
  t: number
  private at: Vec
  private down: number | null = null
  private rng: Rng

  constructor(id: CursorId, home: Vec, start: number, rng: Rng) {
    const i = CURSORS.indexOf(id)
    this.id = id
    this.t = start
    this.at = home
    this.rng = rng
    this.track = {
      home,
      sway: [i * 1.7, i * 2.3 + 1, i * 0.9 + 2, i * 3.1 + 0.4],
      moves: [],
      downs: [],
      cheers: [],
    }
  }

  until(t: number) {
    this.t = Math.max(this.t, t)
    return this
  }

  wait(s: number) {
    this.t += s
    return this
  }

  moveTo(to: Vec, opts: { pace?: number; correct?: boolean; bend?: number } = {}) {
    const d = distance(this.at, to)
    if (d < 0.5) return this
    const pace = opts.pace ?? 1
    const dir = { x: (to.x - this.at.x) / d, y: (to.y - this.at.y) / d }
    if (d > 120 && pace <= 1.2) {
      const back = this.rng.range(2, 4)
      this.path([{ x: this.at.x - dir.x * back, y: this.at.y - dir.y * back }], 0.07)
    }
    const bend = opts.bend ?? this.rng.range(0.06, 0.16)
    const side = this.rng.sign()
    let end = to
    if ((opts.correct ?? true) && d > 200) {
      const reach =
        this.rng.next() < 0.7 ? -this.rng.range(0.02, 0.04) : this.rng.range(0.015, 0.03)
      end = { x: to.x + dir.x * d * reach, y: to.y + dir.y * d * reach + this.rng.range(-3, 3) }
    }
    const waypoints =
      d > 90 && this.rng.next() < 0.4
        ? [this.via(0.33, side * bend * 0.8, end), this.via(0.68, -side * bend * 0.6, end), end]
        : [this.via(0.5, side * bend, end), end]
    this.path(waypoints, fitts(d) * pace)
    if (end !== to) this.path([to], this.rng.range(0.15, 0.22))
    return this
  }

  arc(to: Vec, bend: number) {
    const d = distance(this.at, to)
    const points = [this.via(0.3, bend * 0.8, to), this.via(0.7, bend * 0.5, to), to]
    return this.path(points, fitts(d) * 1.15)
  }

  wiggle(size: number) {
    this.cheer()
    const o = this.at
    const points = [1, -1, 0.8, -0.6, 0.3, 0].map((k) => ({
      x: o.x + k * size,
      y: o.y - Math.abs(k) * 2,
    }))
    return this.path(points, 0.42, (u) => u)
  }

  think(radius = 9) {
    const o = this.at
    const points = Array.from({ length: 9 }, (_, k) => {
      const a = -Math.PI / 2 + ((k + 1) / 9) * Math.PI * 2
      return { x: o.x + Math.cos(a) * radius, y: o.y + radius + Math.sin(a) * radius }
    })
    return this.path(points, 0.75, minJerk)
  }

  hop(height = 14) {
    this.cheer()
    const o = this.at
    return this.path([{ x: o.x + 3, y: o.y - height }, o], 0.32, minJerk)
  }

  click() {
    this.press()
    this.t += this.rng.range(0.07, 0.11)
    return this.release()
  }

  drag(to: Vec): [number, number] {
    this.press()
    const down = this.t
    this.t += 0.06
    this.moveTo(to, { pace: 1.35, correct: false, bend: this.rng.range(0.02, 0.06) })
    this.t += this.rng.range(0.1, 0.16)
    const at = this.t
    this.release()
    return [down, at]
  }

  perform(gesture: Gesture, rect: Rect): number {
    const o = this.at
    const span = Math.min(rect.w * 0.55, 220)
    switch (gesture) {
      case "tap":
        return this.click().t
      case "double":
        this.tap(0.05)
        this.wait(0.07)
        return this.tap(0.05).t
      case "pick":
        this.click()
        this.path([{ x: o.x + 4, y: o.y + 24 }], 0.3, minJerk)
        this.wait(0.12)
        return this.click().t
      case "lift":
        return this.hold([{ x: o.x + 2, y: o.y - 18 }], 0.36)
      case "sweep":
        return this.hold([{ x: o.x + span, y: o.y + 1 }], 0.5)
      case "push":
        return this.hold([{ x: rect.x + rect.w - 10, y: o.y }], 0.38)
      case "lasso": {
        const r = Math.min(rect.h * 0.75, 22)
        const ring = Array.from({ length: 10 }, (_, k) => {
          const a = Math.PI + ((k + 1) / 10) * Math.PI * 2
          return { x: o.x + r + Math.cos(a) * r * 1.6, y: o.y + Math.sin(a) * r }
        })
        return this.hold(ring, 0.62)
      }
      case "hover":
        this.path(
          [
            { x: o.x + span * 0.5, y: o.y - 2 },
            { x: o.x + span, y: o.y + 1 },
          ],
          0.7,
        )
        return this.t
    }
  }

  private path(points: Vec[], duration: number, ease = glide) {
    this.track.moves.push({
      t0: this.t,
      t1: this.t + duration,
      ease,
      ...sample([this.at, ...points]),
    })
    this.t += duration
    this.at = points.at(-1)!
    return this
  }

  private via(f: number, offset: number, to: Vec): Vec {
    const d = distance(this.at, to) || 1
    const dir = { x: (to.x - this.at.x) / d, y: (to.y - this.at.y) / d }
    return {
      x: this.at.x + dir.x * d * f - dir.y * offset * d,
      y: this.at.y + dir.y * d * f + dir.x * offset * d,
    }
  }

  private press() {
    this.t += this.rng.range(0.1, 0.16)
    this.down = this.t
  }

  private release() {
    if (this.down === null) return this
    this.t += 0.04
    this.track.downs.push([this.down, this.t])
    this.down = null
    this.t += 0.06
    return this
  }

  private tap(hold: number) {
    this.press()
    this.t += hold
    return this.release()
  }

  private cheer() {
    this.track.cheers.push(this.t)
  }

  private hold(points: Vec[], duration: number) {
    this.press()
    this.path(points, duration, minJerk)
    const at = this.t
    this.release()
    return at
  }
}
