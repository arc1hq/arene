import {
  SECTIONS,
  select,
  TARGETS,
  TIMES,
  type Rect,
  type SectionId,
  type StepId,
  type TargetId,
} from "./contract"
import { followMark, rectIn, seen, staticMode } from "./dom"
import { createPainter, type Timeline } from "./paint"
import { buildScript, type Script } from "./script"
import { createSim } from "./sim"

type Hooks = {
  apply: (ids: StepId[]) => void
  face: (on: boolean) => void
  done: (on: boolean) => void
}

const NEVER = 1e9
const LATE_START = 0.15

const IDLE: Timeline = {
  frames: [],
  bubbles: [],
  split: NEVER,
  steps: [],
  finale: { gather: NEVER, close: NEVER, land: NEVER },
  end: NEVER,
}

function startedAt(landed: boolean) {
  const now = performance.now()
  return landed ? Math.max(0, now - TIMES.split * 1000) : now
}

function measure(board: HTMLElement) {
  const rect = (selector: string) => {
    const el = board.querySelector(selector)
    return el ? rectIn(board, el) : undefined
  }
  const sections: Partial<Record<SectionId, Rect>> = {}
  for (const id of SECTIONS) {
    const box = rect(select("section", id))
    if (box) sections[id] = box
  }
  const targets: Partial<Record<TargetId, Rect>> = {}
  for (const id of TARGETS) {
    const box = rect(select("target", id))
    if (box) targets[id] = box
  }
  return { sections, targets }
}

function createDirector(board: HTMLElement, landed: boolean) {
  const center = { x: board.clientWidth / 2, y: board.clientHeight / 2 }
  const sim = createSim(center)
  const follow = followMark(board, board.querySelector<HTMLElement>(select("world")))
  const paint = createPainter(board, sim, center, follow.drift)

  let hooks: Hooks | null = null
  let release = () => {}
  const bound = new Promise<void>((resolve) => {
    release = resolve
  })
  let latched = { count: -1, face: false, done: false }
  let script: Script | null = null
  let mark: Rect | null = null
  let raf = 0
  let stopped = false
  let paused: number | null = null

  const from = Number(new URLSearchParams(location.search).get("t") ?? 0) || 0
  let origin = startedAt(landed) - from * 1000
  const clock = (now: number) => paused ?? (now - origin) / 1000
  const end = () => script?.end ?? Number.POSITIVE_INFINITY

  const emit = (t: number, timeline: Timeline) => {
    if (!hooks) return
    const applied = timeline.steps.filter((step) => t >= step.apply)
    if (applied.length !== latched.count) {
      latched.count = applied.length
      hooks.apply(applied.map((step) => step.id))
    }
    const face = t >= timeline.finale.land
    if (face !== latched.face) {
      latched.face = face
      hooks.face(face)
    }
    const done = t >= timeline.end
    if (done !== latched.done) {
      latched.done = done
      hooks.done(done)
    }
  }

  const tick = (now: number) => {
    const t = clock(now)
    const timeline = script ?? IDLE
    sim.advance(Math.min(t, end() + 2))
    paint(t, timeline)
    emit(t, timeline)
  }

  const loop = (now: number) => {
    tick(now)
    raf = requestAnimationFrame(loop)
  }
  raf = requestAnimationFrame(loop)

  const skip = () => {
    if (!script) return
    paused = null
    const now = performance.now()
    origin = now - script.end * 1000
    board.classList.add("no-transitions")
    tick(now)
    void board.offsetHeight
    board.classList.remove("no-transitions")
  }

  Object.assign(window, {
    __assembly: {
      get ready() {
        return script !== null
      },
      get end() {
        return end()
      },
      get steps() {
        return script?.steps ?? []
      },
      seek: (t: number) => {
        paused = t
      },
      play: () => {
        paused = null
      },
      skip,
    },
  })

  const prepare = async () => {
    await Promise.all([document.fonts.ready, bound])
    if (stopped) return
    const anchor = follow.anchor()
    if (!anchor) return
    mark = anchor
    const next = buildScript(
      { center, mark, ...measure(board) },
      Math.max(TIMES.split + TIMES.unfold, clock(performance.now()) + LATE_START),
    )
    sim.attach(next, mark)
    script = next
  }
  void prepare()

  return {
    board,
    skip,
    bind(next: Hooks) {
      hooks = next
      latched = { count: -1, face: false, done: false }
      release()
    },
    stop() {
      stopped = true
      hooks = null
      cancelAnimationFrame(raf)
      follow.stop()
    },
  }
}

type Director = ReturnType<typeof createDirector>

let booted: Director | null = null

export function boot() {
  if (typeof document === "undefined" || booted || staticMode() || seen()) return
  const board = document.querySelector<HTMLElement>(select("board"))
  if (board) booted = createDirector(board, true)
}

export function adopt(board: HTMLElement) {
  const director = booted?.board === board ? booted : createDirector(board, false)
  if (booted && booted !== director) booted.stop()
  booted = null
  return director
}
