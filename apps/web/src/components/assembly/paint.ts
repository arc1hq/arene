import {
  ATTR,
  BURSTS,
  CURSOR_COLOR,
  CURSORS,
  HALO,
  SECTIONS,
  STEPS,
  select,
  type BurstId,
  type Rect,
  type SectionId,
  type Vec,
} from "./contract"
import { type Writer, createWriter, rectIn } from "./dom"
import { clamp, critical, seeded, smooth, springProgress } from "./engine"
import { piecePath, poseTransform } from "./geometry"
import { FRAME_FADE, type Script } from "./script"
import type { Sim } from "./sim"

export type Timeline = Pick<Script, "split" | "frames" | "bubbles" | "steps" | "finale" | "end">

const REVEAL = critical(260)
const FADE = critical(300)
const RING = 5
const SEAM = 1.2
const NARROWING = 0.2
const DUSK = { lead: 0.06, stagger: 0.025, span: 0.17 }
const SWAP = { settle: 0.04, fade: 0.08 }
const BUDDY_SIZE = 22
const FACE_VIEWBOX = 256
const EYE = { w: 46, h: 74, sep: 38, y: 126, min: 6 }
const SMILE = { bend: 2, lift: 8 }
const PERK = 0.12
const KAPPA = 4 / 3
const QUARTER = 0.5523
const THUNK = { depth: 0.045, period: 0.2, decay: 0.07 }

type Spark = {
  angle: number
  from: number
  to: number
  size: number
  delay: number
  life: number
}

type Range = [number, number]

function burst(
  id: BurstId,
  seed: number,
  shape: { rays: number[]; spread: number; from: Range; to: Range; size: Range },
): Spark[] {
  const rng = seeded(seed)
  return Array.from({ length: BURSTS[id] }, (_, i) => ({
    angle:
      ((shape.rays[i % shape.rays.length]! + rng.range(-shape.spread, shape.spread)) * Math.PI) /
      180,
    from: rng.range(...shape.from),
    to: rng.range(...shape.to),
    size: rng.range(...shape.size),
    delay: rng.range(0, 0.04),
    life: rng.range(0.32, 0.5),
  }))
}

const SPARKS: Record<BurstId, Spark[]> = {
  split: burst("split", 0x5ba2c, {
    rays: [-90, 30, 150],
    spread: 26,
    from: [4, 8],
    to: [22, 38],
    size: [0.9, 1.7],
  }),
  seal: burst("seal", 0x5ea1, {
    rays: [0, 60, 120, 180, 240, 300],
    spread: 12,
    from: [-2, 2],
    to: [22, 40],
    size: [1.6, 2.6],
  }),
}

const thunk = (since: number) =>
  since > 0
    ? 1 +
      THUNK.depth * Math.exp(-since / THUNK.decay) * Math.sin((since / THUNK.period) * Math.PI * 2)
    : 1

type Eyes = { root: SVGGElement; head: SVGPathElement; left: SVGPathElement; right: SVGPathElement }
type Frame = { root: HTMLElement; size: HTMLElement | null }
type Bubble = { root: HTMLElement; text: HTMLElement | null }

const fixed = (v: number, digits = 3) => v.toFixed(digits)

const shadow = (k: number) =>
  k > 0.01 ? `drop-shadow(0 1px 1.5px oklch(0 0 0 / ${fixed(k * 0.24)}))` : "none"

function eyePath(cx: number, cy: number, w: number, h: number, smile: number) {
  const r = Math.min(w, h) / 2
  const k = QUARTER * r
  const top = cy - h / 2
  const shoulder = top + r
  const base = cy + h / 2 - r
  const dip = base + KAPPA * r * (1 - SMILE.bend * smile)
  const [l, c, rt] = [cx - r, cx, cx + r].map((v) => fixed(v, 2))
  return [
    `M${l} ${fixed(shoulder, 2)}`,
    `C${l} ${fixed(shoulder - k, 2)} ${fixed(cx - k, 2)} ${fixed(top, 2)} ${c} ${fixed(top, 2)}`,
    `C${fixed(cx + k, 2)} ${fixed(top, 2)} ${rt} ${fixed(shoulder - k, 2)} ${rt} ${fixed(shoulder, 2)}`,
    `L${rt} ${fixed(base, 2)}`,
    `C${rt} ${fixed(dip, 2)} ${l} ${fixed(dip, 2)} ${l} ${fixed(base, 2)}`,
    "Z",
  ].join("")
}

const STEP_META = new Map(STEPS.map((step) => [step.id, step]))

function queryParts(board: HTMLElement) {
  const one = <T extends Element = HTMLElement>(selector: string) =>
    board.querySelector<T>(selector)
  const all = <T extends Element>(selector: string) => [...board.querySelectorAll<T>(selector)]
  const frame = (id: string): Frame | null => {
    const root = one(select("frame", id))
    return root && { root, size: root.querySelector<HTMLElement>(select("frameSize")) }
  }

  const eyes = new Map<string, Eyes>()
  for (const root of all<SVGGElement>(select("buddy"))) {
    const [head, left, right] = root.querySelectorAll<SVGPathElement>("path")
    const id = root.getAttribute(ATTR.buddy)
    if (id && head && left && right) eyes.set(id, { root, head, left, right })
  }

  const bubbles = new Map<string, Bubble>()
  for (const id of CURSORS) {
    const root = one(select("bubble", id))
    if (root) bubbles.set(id, { root, text: root.querySelector<HTMLElement>(select("bubbleText")) })
  }

  const frames = new Map<string, Frame>()
  const sections = new Map<SectionId, HTMLElement>()
  for (const id of SECTIONS) {
    const root = one(select("section", id))
    const box = frame(id)
    if (!root || !box) continue
    sections.set(id, root)
    frames.set(id, box)
  }
  for (const step of STEPS) {
    const box = frame(step.id)
    if (box) frames.set(step.id, box)
  }

  return {
    one,
    seed: one<SVGPathElement>(select("seed")),
    pieces: all<SVGPathElement>(select("piece")),
    sparks: {
      split: all<SVGCircleElement>(select("spark", "split")),
      seal: all<SVGCircleElement>(select("spark", "seal")),
    },
    eyes,
    bubbles,
    frames,
    sections,
  }
}

export function createPainter(board: HTMLElement, sim: Sim, center: Vec, drift: () => Vec) {
  const parts = queryParts(board)
  const set: Writer = createWriter()

  const place = (frame: Frame, box: Rect) => {
    set(frame.root, "transform", `translate(${fixed(box.x, 1)}px, ${fixed(box.y, 1)}px)`)
    set(frame.root, "width", `${fixed(box.w, 1)}px`)
    set(frame.root, "height", `${fixed(box.h, 1)}px`)
  }

  const paintBurst = (id: BurstId, t: number, at: number, origin: Vec, rim: number) => {
    SPARKS[id].forEach((spark, i) => {
      const el = parts.sparks[id][i]
      if (!el) return
      const u = (t - at - spark.delay) / spark.life
      const live = u > 0 && u < 1
      set(el, "opacity", live ? fixed(1 - u * u) : "0")
      if (!live) return
      const r = rim + spark.from + (spark.to - spark.from) * (1 - (1 - u) ** 3)
      set(el, "cx", fixed(origin.x + Math.cos(spark.angle) * r, 2))
      set(el, "cy", fixed(origin.y + Math.sin(spark.angle) * r, 2))
      set(el, "r", fixed(spark.size * (1 - 0.6 * u), 2))
      if (id === "seal") set(el, "fill", CURSOR_COLOR[CURSORS[i % CURSORS.length]!])
    })
  }

  const paintSparks = (t: number, { split, finale }: Timeline) => {
    paintBurst("split", t, split, center, 0)
    const hexagon = sim.hexagon()
    paintBurst("seal", t, finale.close, hexagon.center, hexagon.radius)
  }

  const paintPieces = (t: number, { split: at, finale }: Timeline) => {
    const split = t >= at
    if (parts.seed) set(parts.seed, "opacity", split ? "0" : "1")
    const dawn = 1 - smooth(at, at + 0.45, t)
    const seal =
      smooth(finale.close - 0.3, finale.close - 0.1, t) *
      (1 - smooth(finale.land + SWAP.settle, finale.land + SWAP.fade, t))
    sim.pieces().forEach((piece, i) => {
      const el = parts.pieces[i]
      if (!el) return
      const shown = piece.live && split && t < finale.land + SWAP.fade
      set(el, "opacity", shown ? "1" : "0")
      if (!shown) return
      const shape = { radius: Math.max(0, piece.radius.x), sag: Math.max(0, piece.sag.x) }
      set(el, "d", piecePath(shape))
      const pose = poseTransform({
        x: piece.tip.x,
        y: piece.tip.y,
        angle: piece.angle.x,
        size: piece.size.x * piece.press.x * thunk(t - finale.close),
      })
      set(el, "transform", `${pose} scale(${fixed(piece.breadth.x)} 1)`)
      const order = Math.round((((piece.angle.x - 180) % 360) + 360) / 60) % 6
      const dusk = smooth(0, DUSK.span, t - finale.close + DUSK.lead - order * DUSK.stagger)
      const tone = Math.max(dawn, dusk)
      const own = CURSOR_COLOR[CURSORS[piece.owner]]
      const mate = CURSOR_COLOR[CURSORS[piece.mate]]
      const hue = `color-mix(in oklch, ${own}, ${mate} ${fixed(piece.blend * 50, 1)}%)`
      const fill = `color-mix(in oklab, ${hue}, var(--foreground) ${fixed(tone * 100, 1)}%)`
      const ring = clamp((1 - piece.breadth.x) / NARROWING) * (1 - dusk)
      set(el, "fill", fill)
      set(el, "stroke", `color-mix(in oklab, ${HALO}, ${fill} ${fixed((1 - ring) * 100, 1)}%)`)
      set(el, "stroke-width", fixed(ring * RING + seal * SEAM, 2))
      set(el, "filter", shadow(ring))
    })
  }

  const paintBuddies = () => {
    for (const buddy of sim.buddies()) {
      const eyes = parts.eyes.get(buddy.cursor)
      if (!eyes) continue
      const s = Math.max(0, buddy.scale.x)
      set(eyes.root, "opacity", s > 0.01 ? fixed(clamp(s)) : "0")
      if (s <= 0.01) continue
      const k = (BUDDY_SIZE / FACE_VIEWBOX) * s
      const half = FACE_VIEWBOX / 2
      set(
        eyes.root,
        "transform",
        `translate(${fixed(buddy.x.x, 2)} ${fixed(buddy.y.x, 2)}) rotate(${fixed(buddy.tilt.x, 2)}) scale(${fixed(k, 4)}) translate(-${half} -${half})`,
      )
      set(eyes.head, "fill", CURSOR_COLOR[buddy.cursor])
      set(eyes.root, "filter", shadow(s))
      const smile = clamp(buddy.smile.x)
      const h = Math.max(EYE.h * buddy.lid.x, EYE.min)
      const w = EYE.w * (1 + (1 - Math.min(buddy.lid.x, 1)) * 0.2)
      const y = EYE.y + buddy.lookY.x - smile * SMILE.lift
      for (const [eye, side] of [
        [eyes.left, -1],
        [eyes.right, 1],
      ] as const) {
        const perk = 1 + side * buddy.perk.x * PERK
        const x = half + side * EYE.sep + buddy.lookX.x
        set(eye, "d", eyePath(x, y, w * perk, Math.max(h * perk, EYE.min), smile))
      }
    }
  }

  const paintBubbles = (t: number, { bubbles }: Timeline) => {
    for (const buddy of sim.buddies()) {
      const bubble = parts.bubbles.get(buddy.cursor)
      if (!bubble) continue
      const cue = bubbles.find((b) => b.cursor === buddy.cursor && t >= b.t0 && t < b.t1 + 0.4)
      const chat = cue
        ? springProgress(t - (cue.chars[0] ?? cue.t0) + 0.08, FADE) *
          (1 - smooth(cue.t1, cue.t1 + 0.25, t))
        : 0
      set(bubble.root, "opacity", fixed(clamp(chat)))
      if (chat > 0) {
        set(
          bubble.root,
          "transform",
          `translate(${fixed(buddy.x.x + 16, 1)}px, ${fixed(buddy.y.x - 11, 1)}px) scale(${fixed(0.9 + 0.1 * clamp(chat))})`,
        )
      }
      if (cue && bubble.text) {
        set(bubble.text, "text", cue.text.slice(0, cue.chars.filter((c) => c <= t).length))
      }
    }
  }

  const paintSectionFrames = (t: number, { frames }: Timeline) => {
    for (const cue of frames) {
      const frame = parts.frames.get(cue.id)
      const section = parts.sections.get(cue.id)
      if (!frame || !section) continue
      const p = springProgress(t - cue.build, REVEAL)
      set(section, "opacity", fixed(clamp(p * 1.3)))
      set(section, "transform", p > 0.999 ? "none" : `translateY(${fixed((1 - p) * 8, 2)}px)`)
      const visible = t < cue.t0 ? 0 : 1 - smooth(cue.build, cue.build + 0.35, t)
      set(frame.root, "opacity", fixed(visible))
      if (!visible) continue
      const { rect } = cue
      const tip = sim.tip(cue.cursor)
      const box =
        t < cue.t1
          ? {
              x: Math.min(rect.x, tip.x),
              y: Math.min(rect.y, tip.y),
              w: Math.abs(tip.x - rect.x),
              h: Math.abs(tip.y - rect.y),
            }
          : rect
      place(frame, box)
      if (frame.size) {
        set(frame.size, "text", `${Math.round(box.w)} × ${Math.round(box.h)}`)
        set(frame.size, "opacity", fixed(1 - smooth(cue.t1 + 0.12, cue.t1 + 0.32, t)))
      }
    }
  }

  const paintStepFrames = (t: number, { steps }: Timeline) => {
    for (const step of steps) {
      const frame = parts.frames.get(step.id)
      if (!frame) continue
      const visible = t < step.select ? 0 : 1 - smooth(step.end, step.end + FRAME_FADE, t)
      set(frame.root, "opacity", fixed(visible))
      if (!visible) continue
      const meta = STEP_META.get(step.id)
      const el = meta && parts.one(select("target", meta.target))
      if (!meta || !el) continue
      const live = rectIn(board, el)
      const shift = drift()
      place(frame, { ...live, x: live.x - shift.x, y: live.y - shift.y })
      if (frame.size) {
        set(frame.size, "text", meta.change)
        set(frame.size, "opacity", fixed(smooth(step.apply - 0.35, step.apply - 0.15, t)))
      }
    }
  }

  return (t: number, timeline: Timeline) => {
    paintSparks(t, timeline)
    paintPieces(t, timeline)
    paintBuddies()
    paintBubbles(t, timeline)
    paintSectionFrames(t, timeline)
    paintStepFrames(t, timeline)
  }
}
