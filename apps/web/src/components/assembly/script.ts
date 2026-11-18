import { Actor, type Track } from "./actor"
import {
  SECTION_OWNERS,
  STEPS,
  TIMES,
  type CursorId,
  type Gesture,
  type Owner,
  type Rect,
  type SectionId,
  type StepId,
  type Step,
  type TargetId,
  type Vec,
} from "./contract"
import { clamp, seeded, type Rng } from "./engine"
import { CLUSTER, clusterPose } from "./geometry"

export type Layout = {
  center: Vec
  sections: Partial<Record<SectionId, Rect>>
  targets: Partial<Record<TargetId, Rect>>
  mark: Rect
}

type FrameCue = {
  id: SectionId
  cursor: CursorId
  rect: Rect
  t0: number
  t1: number
  build: number
}

type StepCue = { id: StepId; cursor: CursorId; select: number; apply: number; end: number }

type BubbleCue = { cursor: CursorId; text: string; t0: number; t1: number; chars: number[] }

type Finale = { gather: number; close: number; land: number }

export type Script = {
  split: number
  start: number
  tracks: Record<CursorId, Track>
  frames: FrameCue[]
  bubbles: BubbleCue[]
  blinks: Record<CursorId, number[]>
  steps: StepCue[]
  finale: Finale
  end: number
}

const RNG_SEED = 0xc0ffee
const BUILD_DELAY = 0.3
const FINALE = { close: 0.85, land: 1.15, end: 1.2 }
const TARGET_OPENS = 0.2
const LEAD = 0.8
const PRESS = 0.12
const STEP_HOLD = 0.35
const SETTLE = 0.2
const BUILD_TEMPO = 0.6
export const FRAME_FADE = 0.2
const TYPING_CPS = 22
const FROM_EDGE = new Set<Gesture>(["sweep", "hover", "push"])

function typeTimes(rng: Rng, text: string, start: number, cps: number) {
  const chars: number[] = []
  let t = start
  for (const ch of text) {
    t += (1 / cps) * rng.range(0.55, 1.5) + (ch === " " ? rng.range(0.02, 0.08) : 0)
    chars.push(t)
  }
  return chars
}

function blinkTimes(rng: Rng, start: number, end: number) {
  const times: number[] = []
  let t = start + rng.range(1, 2)
  while (t < end) {
    times.push(t)
    if (rng.next() < 0.1) times.push(t + 0.2)
    t += rng.range(3.2, 5.6)
  }
  return times
}

const topLeft = (r: Rect): Vec => ({ x: r.x, y: r.y })
const bottomRight = (r: Rect): Vec => ({ x: r.x + r.w, y: r.y + r.h })

export function buildScript(layout: Layout, start: number): Script {
  const rng = seeded(RNG_SEED)
  const home = (owner: Owner) => clusterPose(layout.center, owner, CLUSTER.grown, CLUSTER.spread)
  const ada = new Actor("ada", home(0), start, rng)
  const rio = new Actor("rio", home(1), start, rng)
  const june = new Actor("june", home(2), start, rng)
  const actors = { ada, rio, june }
  const frames: FrameCue[] = []
  const bubbles: BubbleCue[] = []

  const frame = (id: SectionId) => {
    const actor = actors[SECTION_OWNERS[id]]
    const rect = layout.sections[id]
    if (!rect) return null
    actor.moveTo(topLeft(rect))
    const [t0, t1] = actor.drag(bottomRight(rect))
    const cue = { id, cursor: actor.id, rect, t0, t1, build: t1 + BUILD_DELAY }
    frames.push(cue)
    return cue
  }

  const say = (actor: Actor, text: string, hold: number) => {
    const t0 = actor.t
    const chars = typeTimes(rng, text, t0 + 0.2, TYPING_CPS)
    const t1 = (chars.at(-1) ?? t0) + hold
    bubbles.push({ cursor: actor.id, text, t0, t1, chars })
    return t1
  }

  const corner = (id: SectionId) => topLeft(layout.sections[id] ?? layout.mark)

  ada.arc(corner("intro"), 0.22)
  june.wait(0.08).arc(corner("specimen"), -0.18)
  rio.wait(0.16).arc(corner("links"), 0.26)

  frame("intro")
  const specimen = frame("specimen")
  frame("links")
  ada.hop()
  rio.think()

  const steps: StepCue[] = []
  const opens = (specimen?.build ?? june.t) + TARGET_OPENS
  const free: Partial<Record<TargetId, number>> = {}
  const pending: Step[] = [...STEPS]
  for (const actor of [ada, rio, june]) actor.tempo = BUILD_TEMPO
  while (pending.length > 0) {
    const { cursor } = pending.reduce((a, b) => (actors[b.cursor].t < actors[a.cursor].t ? b : a))
    const freeAt = (step: Step) => free[step.target] ?? opens
    const step = pending
      .filter((next) => next.cursor === cursor)
      .reduce((a, b) => (freeAt(b) < freeAt(a) ? b : a))
    pending.splice(pending.indexOf(step), 1)
    const actor = actors[step.cursor]
    const rect = layout.targets[step.target]
    if (!rect) continue
    const spot = {
      x:
        rect.x +
        rect.w * (FROM_EDGE.has(step.gesture) ? rng.range(0.12, 0.2) : rng.range(0.5, 0.75)),
      y: rect.y + Math.min(rect.h * 0.5, rng.range(10, 18)),
    }
    actor.until(opens - LEAD)
    actor.moveTo(spot)
    actor.until(freeAt(step) - PRESS)
    const select = actor.t + PRESS
    actor.click()
    actor.wait(rng.range(0.08, 0.16))
    const apply = actor.perform(step.gesture, rect)
    const end = apply + STEP_HOLD
    steps.push({ id: step.id, cursor: step.cursor, select, apply, end })
    free[step.target] = end + FRAME_FADE
  }
  for (const actor of [ada, rio, june]) actor.tempo = 1
  steps.sort((a, b) => a.apply - b.apply)
  const applied = steps.at(-1)?.apply ?? june.t

  const card = layout.targets.table ?? layout.mark
  const bounds = { w: layout.center.x * 2, h: layout.center.y * 2 }
  const rest = (fx: number, fy: number, jitter: number): Vec => ({
    x: clamp(card.x + card.w * fx + rng.range(-jitter, jitter), 16, bounds.w - 120),
    y: clamp(card.y + card.h * fy + rng.range(-jitter, jitter), 16, bounds.h - 60),
  })
  const done = applied + SETTLE
  ada.until(done)
  ada.moveTo(rest(0.86, -0.12, 18))
  const shipped = say(ada, "ship it?", 1)
  rio.until(done + 0.3)
  rio.moveTo(rest(0.34, 0.62, 24))
  june.until(ada.t + 0.45)
  june.moveTo(rest(0.7, 1.12, 20))
  june.hop(10)
  const replied = say(june, "ship it.", 0.8)

  const gather = Math.max(shipped, replied + 0.05, rio.t + 0.3)

  return {
    split: start - TIMES.unfold,
    start,
    tracks: { ada: ada.track, rio: rio.track, june: june.track },
    frames,
    bubbles,
    blinks: {
      ada: blinkTimes(rng, start, gather),
      rio: blinkTimes(rng, start, gather),
      june: blinkTimes(rng, start, gather),
    },
    steps,
    finale: { gather, close: gather + FINALE.close, land: gather + FINALE.land },
    end: gather + FINALE.land + FINALE.end,
  }
}
