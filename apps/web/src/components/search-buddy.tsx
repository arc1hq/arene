import { useEffect, useId, useRef } from "react"
import * as stylex from "@stylexjs/stylex"
import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { color } from "@ui/theme/tokens.stylex"
import { HEAD_PATH, MOODS } from "@/components/carbon-face"

const SIZE = 44
const EDGE = 16
const CLEARANCE = 12
const CENTER = { x: 128, y: 126 }
const SEP = 30
const EYE = { wid: 36, len: 58 }
const LIFT = { rest: 30, up: 37, low: 24 }

const SLEEP_AFTER = 13000
const YAWN_BEFORE = 2200
const ENGAGED_FOR = 2600
const DIZZY_BOOPS = 5
const STARTLE_RANGE = 120
const STARTLE_SPEED = 1.5
const STROKE = 0.14
const READ_AFTER = 900
const FAST_TYPING = 140

type Mood = keyof typeof MOODS
type Point = { x: number; y: number }
type Spring = { x: number; v: number; k: number; d: number }

const rnd = (a: number, b: number) => a + Math.random() * (b - a)
const sign = () => (Math.random() < 0.5 ? -1 : 1)
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))
const ap = (cur: number, tgt: number, k: number, dt: number) =>
  cur + (tgt - cur) * (1 - Math.exp(-k * dt))
const springOf = (k: number, d: number, x = 0): Spring => ({ x, v: 0, k, d })
const step = (s: Spring, target: number, dt: number) => {
  s.v += ((target - s.x) * s.k - s.v * s.d) * dt
  s.x += s.v * dt
}

function weighted<K extends string>(table: Partial<Record<K, number>>): K {
  const entries = Object.entries(table) as [K, number][]
  let at = Math.random() * entries.reduce((sum, [, w]) => sum + w, 0)
  for (const [key, w] of entries) {
    if (at < w) return key
    at -= w
  }
  return entries[0]![0]
}

const styles = stylex.create({
  anchor: {
    position: "absolute",
    zIndex: -1,
    top: 0,
    left: 0,
    display: { default: "none", [breakpoints.md]: "block" },
    width: SIZE,
    height: SIZE,
    color: color.foreground,
    pointerEvents: "none",
  },
  head: {
    display: "block",
    width: "100%",
    height: "100%",
    overflow: "visible",
    transformOrigin: "50% 62%",
    pointerEvents: "auto",
    cursor: "pointer",
    userSelect: "none",
    touchAction: "manipulation",
  },
  sclera: {
    fill: color.background,
  },
})

type Controller = { query: (value: string, empty: boolean) => void }

export function SearchBuddy({ query, empty }: { query: string; empty: boolean }) {
  const maskId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const headRef = useRef<SVGSVGElement>(null)
  const eyesRef = useRef<SVGGElement>(null)
  const eyeLRef = useRef<SVGRectElement>(null)
  const eyeRRef = useRef<SVGRectElement>(null)
  const zRef = useRef<SVGTextElement>(null)
  const controller = useRef<Controller | null>(null)

  useEffect(() => {
    const root = rootRef.current
    const head = headRef.current
    const eyes = eyesRef.current
    const eyeL = eyeLRef.current
    const eyeR = eyeRRef.current
    const z = zRef.current
    const popup = root?.closest<HTMLElement>('[data-slot="dialog-content"]')
    if (!root || !head || !eyes || !eyeL || !eyeR || !z || !popup) return

    const ranges = (): [number, number][] => {
      const min = EDGE
      const max = Math.max(min, popup.clientWidth - SIZE - EDGE)
      const mascot = document.querySelector('[data-slot="carbon-face"]')
      if (!mascot) return [[min, max]]
      const m = mascot.getBoundingClientRect()
      const p = popup.getBoundingClientRect()
      if (m.bottom < p.top - SIZE || m.top > p.top) return [[min, max]]
      const from = m.left - p.left - SIZE - CLEARANCE
      const to = m.right - p.left + CLEARANCE
      const open: [number, number][] = [
        [min, Math.min(max, from)],
        [Math.max(min, to), max],
      ]
      return open.filter(([a, b]) => b >= a)
    }
    const nextSpot = (from?: number) => {
      const open = ranges()
      if (!open.length) return EDGE
      const total = open.reduce((sum, [a, b]) => sum + (b - a), 0)
      const sample = () => {
        let at = Math.random() * total
        for (const [a, b] of open) {
          if (at <= b - a) return a + at
          at -= b - a
        }
        return open[open.length - 1]![1]
      }
      let spot = sample()
      for (let i = 0; i < 12 && from !== undefined && Math.abs(spot - from) < 80; i++)
        spot = sample()
      return spot
    }
    const reachable = (from: number, want: number) => {
      const open = ranges()
      const home = open.find(([a, b]) => from >= a - 1 && from <= b + 1) ?? open[0]
      return home ? clamp(want, home[0], home[1]) : from
    }

    const P = {
      lift: springOf(120, 15),
      x: springOf(14, 7.5, nextSpot()),
      roll: springOf(90, 9),
      shift: springOf(320, 16),
    }
    const T = { x: P.x.x, roll: 0, shift: 0 }

    const render = (lift: number, sx = 1, sy = 1) => {
      const x = P.x.x + P.shift.x
      head.style.transform = `translate(${x.toFixed(2)}px, ${(-lift).toFixed(2)}px) rotate(${P.roll.x.toFixed(2)}deg) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      render(LIFT.rest)
      return
    }

    const g = { gx: 0, gy: 0, sx: 1, sy: 1, lid: 0.35, tilt: 0, asym: 0, pop: 1 }
    const c = { ...g }

    const t0 = performance.now()
    let now = t0
    let last = 0
    let raf = 0

    let up = false
    let relocate = false
    let riseAt = t0 + 380
    let hideAt = Infinity
    let lowUntil = 0
    let tallUntil = 0

    let gestureAt = Infinity
    let gestureUntil = 0
    let creeping = false
    let hopAt = 0
    let yawned = false

    let sleeping = false
    let sad = false
    let hovered = false
    let dozing = false
    let pet = 0
    let petDir = 0
    let approach = 0
    let startledAt = 0
    let prevPointer: (Point & { t: number }) | undefined
    let reading: { points: Point[]; holds: number[]; i: number; nextAt: number } | undefined
    let highlightEl: Element | null = null
    let highlightSince = 0
    let readEl: Element | null = null
    let navAt = 0
    let keyTimes: number[] = []
    let eager = false
    let eagerUntil = 0
    let deletes = 0
    let mark = { text: "", from: 0, for: 0 }
    let glyph = "z"
    let boops: number[] = []
    let dizzyUntil = 0
    let lastActive = t0
    let engagedUntil = 0
    let lastPointer: Point | undefined
    let pointerAt = 0
    let watch: (() => Point | undefined) | undefined
    let watchUntil = 0
    let gazeAt = Infinity
    let blinkAt = Infinity
    let breath = 0
    let zt = 0

    const timeouts = new Set<ReturnType<typeof setTimeout>>()
    const after = (ms: number, fn: () => void) => {
      const id = setTimeout(() => {
        timeouts.delete(id)
        fn()
      }, ms)
      timeouts.add(id)
    }

    const setMood = (m: Mood) => {
      const d = MOODS[m]
      g.sx = d.sx
      g.sy = d.sy
      g.tilt = d.tilt
      g.asym = d.asym
    }
    const restMood = () => {
      if (sleeping || dozing) return setMood("asleep")
      if (pet > 0.35) return setMood("squint")
      if (eager) return setMood("excited")
      setMood(sad ? "sleepy" : "neutral")
    }
    const blink = (double = Math.random() < 0.25) => {
      g.lid = 0.05
      after(90, () => (g.lid = 1))
      if (double)
        after(210, () => {
          g.lid = 0.05
          after(80, () => (g.lid = 1))
        })
      blinkAt = now + rnd(2000, 5500)
    }
    const pop = (amount = 1.2) => {
      g.pop = amount
      after(130, () => (g.pop = 1))
    }

    const headCenter = () => {
      const r = root.getBoundingClientRect()
      return { x: r.left + SIZE / 2 + P.x.x, y: r.top + SIZE / 2 - P.lift.x }
    }
    const aim = ({ x, y }: Point) => {
      const o = headCenter()
      const dx = x - o.x
      const dy = y - o.y
      const dist = Math.hypot(dx, dy) || 1
      const reach = Math.min(dist / 140, 1)
      g.gx = (dx / dist) * reach * 24
      g.gy = (dy / dist) * reach * 17
    }
    const follow = (target: () => Point | undefined, ms: number) => {
      watch = target
      watchUntil = now + ms
      gazeAt = watchUntil + rnd(300, 900)
    }
    const lookFor = (gx: number, gy: number, ms: number) => {
      watch = undefined
      g.gx = gx
      g.gy = gy
      gazeAt = now + ms
    }

    const input = popup.querySelector<HTMLInputElement>("input")
    const ctx = document.createElement("canvas").getContext("2d")
    const caret = () => {
      if (!input) return undefined
      const r = input.getBoundingClientRect()
      const cs = getComputedStyle(input)
      let w = 0
      if (ctx) {
        ctx.font = cs.font
        w = ctx.measureText(input.value.slice(0, input.selectionStart ?? input.value.length)).width
      }
      const x = r.left + parseFloat(cs.paddingLeft) + w - input.scrollLeft
      return { x: Math.min(x, r.right), y: r.top + r.height / 2 }
    }
    const highlighted = () => {
      const item = popup.querySelector("[data-highlighted]")
      if (!item) return undefined
      const r = item.getBoundingClientRect()
      return { x: r.left + Math.min(r.width * 0.3, 120), y: r.top + r.height / 2 }
    }
    const wander = () => {
      if (Math.random() < 0.3) return lookFor(rnd(-6, 6), rnd(-4, 4), rnd(1800, 3600))
      const fx = rnd(0.05, 0.95)
      const fy = rnd(0.1, 0.9)
      follow(() => {
        const r = popup.getBoundingClientRect()
        return { x: r.left + r.width * fx, y: r.top + r.height * fy }
      }, 0)
      gazeAt = now + rnd(1800, 4200)
    }

    const settle = () => {
      creeping = false
      T.roll = 0
      T.shift = 0
      gestureUntil = 0
    }
    const occupy = (ms: number) => {
      gestureUntil = now + ms
      gestureAt = gestureUntil + rnd(6000, 11000)
      hideAt = Math.max(hideAt, gestureUntil + rnd(600, 1400))
    }
    const seq = (steps: [number, () => void][]) => {
      for (const [at, fn] of steps) after(at, () => up && fn())
    }

    const interest = (): Point | undefined => {
      if (lastPointer && now - pointerAt < 2500) return lastPointer
      return now < engagedUntil ? (highlighted() ?? caret()) : caret()
    }

    const gestures = {
      creep: () => {
        const p = interest()
        const r = popup.getBoundingClientRect()
        const want = p ? p.x - r.left - SIZE / 2 : P.x.x + sign() * rnd(60, 140)
        const to = reachable(P.x.x, want)
        if (Math.abs(to - P.x.x) < 24) return gestures.peer()
        T.x = to
        creeping = true
        hopAt = now
        if (p) follow(() => interest(), 4000)
        occupy(4000)
      },
      peer: () => {
        tallUntil = now + 1600
        lookFor(rnd(-8, 8), 15, 1600)
        setMood("curious")
        seq([
          [1600, settle],
          [1700, restMood],
        ])
        occupy(1800)
      },
      turn: () => {
        const s = sign()
        T.roll = s * 5
        lookFor(s * 22, -2, 2400)
        seq([
          [800, () => ((T.roll = -s * 5), lookFor(-s * 22, 2, 1800))],
          [1700, () => ((T.roll = 0), lookFor(0, 0, 900), blink())],
          [2300, settle],
        ])
        occupy(2400)
      },
      tilt: () => {
        T.roll = sign() * rnd(10, 16)
        setMood("curious")
        const hold = rnd(1200, 2000)
        seq([
          [hold, () => (T.roll = 0)],
          [hold + 100, restMood],
        ])
        occupy(hold + 200)
      },
      peekaboo: () => {
        up = false
        riseAt = now + rnd(450, 700)
        setMood("squint")
        after(700, () => {
          pop(1.15)
          setMood("excited")
          after(700, restMood)
        })
        occupy(1300)
      },
      hop: () => {
        P.lift.v += 200
        P.roll.v += sign() * 140
        pop(1.12)
        occupy(600)
      },
      wiggle: () => {
        setMood("excited")
        seq([
          [0, () => (T.roll = 11)],
          [130, () => (T.roll = -11)],
          [260, () => (T.roll = 9)],
          [390, () => (T.roll = -7)],
          [520, settle],
          [600, restMood],
        ])
        occupy(650)
      },
      shake: () => {
        seq([
          [0, () => (T.shift = 3.5)],
          [120, () => (T.shift = -3.5)],
          [240, () => (T.shift = 3)],
          [360, () => (T.shift = -2)],
          [560, settle],
        ])
        occupy(650)
      },
      stretch: () => {
        tallUntil = now + 1300
        setMood("squint")
        P.lift.v += 60
        seq([
          [1300, restMood],
          [1300, () => blink(true)],
        ])
        occupy(1400)
      },
    }
    type Gesture = keyof typeof gestures
    const perform = (name: Gesture) => {
      settle()
      gestures[name]()
    }

    const showMark = (text: string, ms: number) => {
      mark = { text, from: now, for: ms }
    }

    const startReading = (item: Element) => {
      readEl = item
      const points: Point[] = []
      const holds: number[] = []
      const lines = [...item.querySelectorAll("span")]
        .filter((el) => el.childElementCount === 0 && el.textContent?.trim())
        .slice(0, 2)
      for (const line of lines) {
        const range = document.createRange()
        range.selectNodeContents(line)
        const text = range.getBoundingClientRect()
        const right = Math.min(text.right, line.getBoundingClientRect().right)
        const width = right - text.left
        if (width <= 0) continue
        const n = clamp(Math.round(width / 90), 2, 5)
        for (let k = 0; k < n; k++) {
          points.push({
            x: text.left + 8 + ((width - 8) * k) / (n - 1),
            y: text.top + text.height / 2,
          })
          holds.push(k === 0 ? 260 : k === n - 1 ? 320 : rnd(170, 260))
        }
      }
      if (!points.length) return
      reading = { points, holds, i: 0, nextAt: now + (holds[0] ?? 250) }
      watch = () => reading?.points[reading.i]
      watchUntil = Infinity
      g.sy = 0.86
    }
    const stopReading = () => {
      if (!reading) return
      reading = undefined
      watch = undefined
      watchUntil = 0
      gazeAt = now + rnd(500, 900)
      restMood()
    }

    const startle = () => {
      startledAt = now
      stopReading()
      pop(1.3)
      setMood("excited")
      showMark("!", 700)
      P.lift.v += 90
      after(110, () => hide(rnd(1100, 1700)))
      after(1400, () => {
        setMood("curious")
        after(1000, restMood)
      })
    }
    const doze = () => {
      dozing = true
      settle()
      setMood("asleep")
      watch = undefined
      g.gx = 0
      g.gy = 6
    }
    const undoze = () => {
      dozing = false
      pet = 0
      blink(true)
      setMood("curious")
      after(900, restMood)
    }
    const huh = (big: boolean) => {
      pop(big ? 1.25 : 1.15)
      setMood("curious")
      showMark("?", 1000)
      T.roll = sign() * (big ? 12 : 8)
      P.lift.v += big ? 110 : 60
      after(850, () => {
        T.roll = 0
        restMood()
      })
    }

    const hide = (riseIn: number) => {
      up = false
      relocate = true
      riseAt = now + riseIn
      hideAt = Infinity
      settle()
    }
    const rise = () => {
      up = true
      hideAt = now + rnd(9000, 16000)
      gestureAt = now + rnd(2500, 5000)
      lowUntil = Math.random() < 0.35 ? now + rnd(500, 900) : 0
      P.roll.v += sign() * rnd(30, 70)
      after(80, () => blink())
    }

    const wake = () => {
      sleeping = false
      yawned = false
      settle()
      pop()
      blink(true)
      setMood("curious")
      tallUntil = now + 700
      after(900, restMood)
      if (up) after(300, () => perform("hop"))
    }
    const stir = () => {
      lastActive = now
      yawned = false
      if (sleeping) wake()
    }
    const engage = () => {
      stir()
      if (dozing) undoze()
      engagedUntil = now + ENGAGED_FOR
      hideAt = Math.max(hideAt, engagedUntil + rnd(800, 1800))
    }

    const onPointerMove = (e: PointerEvent) => {
      stir()
      const p = { x: e.clientX, y: e.clientY }
      const t = performance.now()
      const o = headCenter()
      if (prevPointer) {
        const dtp = Math.max(t - prevPointer.t, 1)
        const closing =
          (Math.hypot(prevPointer.x - o.x, prevPointer.y - o.y) -
            Math.hypot(p.x - o.x, p.y - o.y)) /
          dtp
        approach = approach * 0.6 + closing * 0.4
        const near = Math.hypot(p.x - o.x, p.y - o.y) < STARTLE_RANGE
        if (up && !hovered && !sleeping && !dozing && near && approach > STARTLE_SPEED) {
          if (now - startledAt > 1500) startle()
        }
        const dx = p.x - prevPointer.x
        if (hovered && Math.abs(dx) > 1.5 && Math.abs(dx) / dtp < 1.2) {
          const dir = Math.sign(dx)
          if (petDir && dir !== petDir) {
            const was = pet
            pet = Math.min(1, pet + STROKE)
            if (was <= 0.35 && pet > 0.35 && !dozing) setMood("squint")
            if (pet >= 1 && !dozing) doze()
          }
          petDir = dir
        }
      }
      prevPointer = { ...p, t }
      lastPointer = p
      pointerAt = now
      if (e.target instanceof Node && popup.contains(e.target)) navAt = now
      if (hovered) T.roll = clamp((p.x - o.x) * 0.3, -8, 8) * Math.min(1, pet * 2)
      if (creeping || reading || dozing) return
      if (now > watchUntil || !watch) follow(() => p, 1400)
      else watch = () => p
    }
    const onKeyDown = (e: KeyboardEvent) => {
      engage()
      if (["ArrowUp", "ArrowDown", "Home", "End", "PageUp", "PageDown"].includes(e.key)) {
        navAt = now
        stopReading()
        follow(highlighted, ENGAGED_FOR)
        if (Math.random() < 0.3) setMood("curious")
      }
    }
    const onEnter = () => {
      hovered = true
      petDir = 0
      if (!up || sleeping || dozing) return
      stopReading()
      setMood("curious")
      after(600, restMood)
    }
    const onLeave = () => {
      hovered = false
      petDir = 0
      if (!dozing) T.roll = 0
    }
    const onDown = (e: PointerEvent) => {
      e.preventDefault()
      e.stopPropagation()
      if (sleeping) return stir()
      if (dozing) return undoze()
      lastActive = now
      boops = [...boops.filter((at) => now - at < 2000), now]
      pop(1.24)
      P.lift.v += 150
      P.roll.v += sign() * 160
      setMood("squint")
      if (boops.length >= DIZZY_BOOPS) {
        boops = []
        dizzyUntil = now + 1500
        after(1500, settle)
        after(1700, restMood)
      } else after(260, restMood)
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true })
    popup.addEventListener("keydown", onKeyDown)
    head.addEventListener("pointerenter", onEnter)
    head.addEventListener("pointerleave", onLeave)
    head.addEventListener("pointerdown", onDown)

    let lastQuery = ""
    controller.current = {
      query: (value, isEmpty) => {
        const prev = lastQuery
        const typed = value !== prev
        const wasSad = sad
        sad = isEmpty && value.trim().length > 0
        lastQuery = value
        if (typed) {
          engage()
          stopReading()
          if (!creeping) follow(caret, ENGAGED_FOR)
          const t = performance.now()
          if (value.length > prev.length) {
            deletes = 0
            keyTimes = [...keyTimes.filter((at) => t - at < 1500), t].slice(-5)
            const first = keyTimes[0] ?? t
            const pace = keyTimes.length >= 4 ? (t - first) / (keyTimes.length - 1) : Infinity
            if (pace < FAST_TYPING) {
              eagerUntil = now + 700
              tallUntil = Math.max(tallUntil, now + 500)
              if (!eager) {
                eager = true
                setMood("excited")
              }
            }
          } else {
            keyTimes = []
            deletes += 1
            if (!value && prev.length >= 3) huh(true)
            else if (deletes === 5) huh(false)
          }
          P.lift.v += eager ? rnd(35, 55) : rnd(15, 30)
        }
        if (sad && !wasSad) {
          setMood("sleepy")
          if (up) perform("shake")
          after(700, () => lookFor(0, 12, ENGAGED_FOR))
        } else if (!sad && wasSad) {
          pop(1.15)
          setMood("excited")
          tallUntil = now + 600
          if (up) perform("wiggle")
          after(700, restMood)
        } else if (typed && value.length === 1) {
          setMood("excited")
          after(500, restMood)
        }
      },
    }

    blinkAt = t0 + 700
    gazeAt = t0 + 1300
    after(800, () => setMood("curious"))
    after(1900, restMood)
    follow(caret, 1300)

    const frame = (ts: number) => {
      if (!last) last = ts
      const dt = Math.min((ts - last) / 1000, 0.05)
      last = ts
      now = ts

      const idleFor = now - lastActive
      if (!sleeping && !yawned && up && idleFor > SLEEP_AFTER - YAWN_BEFORE) {
        yawned = true
        perform("stretch")
      }
      if (!sleeping && idleFor > SLEEP_AFTER) {
        sleeping = true
        settle()
        setMood("asleep")
        watch = undefined
        g.gx = 0
        g.gy = 8
        T.roll = 6
      }

      const engaged = now < engagedUntil
      const busy = engaged || sad || sleeping || dozing || hovered || !!reading

      if (eager && now > eagerUntil) {
        eager = false
        restMood()
      }
      pet = Math.max(0, pet - dt * (hovered ? 0.05 : 0.35))
      if (dozing && !hovered && pet < 0.3) undoze()

      const item = popup.querySelector("[data-highlighted]")
      if (item !== highlightEl) {
        highlightEl = item
        highlightSince = now
        stopReading()
      }
      if (
        item &&
        !reading &&
        item !== readEl &&
        up &&
        !sleeping &&
        !dozing &&
        !hovered &&
        !creeping &&
        now > dizzyUntil &&
        now - highlightSince > READ_AFTER &&
        now - navAt < READ_AFTER + 2500
      )
        startReading(item)
      if (reading && now >= reading.nextAt) {
        reading.i += 1
        if (reading.i >= reading.points.length) {
          stopReading()
          blink()
        } else reading.nextAt = now + (reading.holds[reading.i] ?? 220)
      }

      if (up) {
        if (!busy && now > hideAt && now > gestureUntil) hide(rnd(450, 1000))
        if (!sleeping && !dozing && !hovered && !reading && now > gestureAt && now > gestureUntil) {
          perform(
            engaged || sad
              ? weighted<Gesture>({ peer: 2, tilt: 1.5, creep: 0.5 })
              : weighted<Gesture>({
                  tilt: 2,
                  turn: 2,
                  peer: 1.5,
                  creep: 1,
                  stretch: 0.6,
                  peekaboo: 0.4,
                  hop: 0.3,
                  wiggle: 0.3,
                }),
          )
        }
      } else {
        if (relocate && P.lift.x < 2) {
          P.x.x = T.x = nextSpot(P.x.x)
          P.x.v = 0
          relocate = false
        }
        if (!relocate && (busy || now > riseAt)) rise()
      }

      if (creeping) {
        const left = T.x - P.x.x
        if (Math.abs(left) < 3 && Math.abs(P.x.v) < 20) {
          creeping = false
          T.roll = 0
          perform("peer")
        } else {
          T.roll = clamp(left * 0.08, -8, 8)
          if (now > hopAt) {
            P.lift.v += 40
            hopAt = now + 320
          }
        }
      }

      if (now < dizzyUntil) {
        const a = now / 85
        watch = undefined
        g.gx = Math.cos(a) * 16
        g.gy = Math.sin(a) * 11
        T.roll = Math.sin(now / 120) * 9
        gazeAt = dizzyUntil + 300
      } else if (!sleeping && !dozing) {
        if (watch && now > watchUntil && now > gazeAt) watch = undefined
        if (!watch && now > gazeAt && !engaged) wander()
        if (now > blinkAt) blink()
      }
      if (watch && !sleeping && !dozing) {
        const p = watch()
        if (p) aim(p)
      }

      const lift = !up
        ? 0
        : now < tallUntil
          ? LIFT.up
          : sleeping || dozing || sad || now < lowUntil
            ? LIFT.low
            : LIFT.rest
      P.lift.k = lift > P.lift.x ? 120 : 220
      P.lift.d = lift > P.lift.x ? 15 : 24
      step(P.lift, lift, dt)
      step(P.x, T.x, dt)
      step(P.roll, T.roll, dt)
      step(P.shift, T.shift, dt)

      c.gx = ap(c.gx, g.gx, 10, dt)
      c.gy = ap(c.gy, g.gy, 10, dt)
      c.sx = ap(c.sx, g.sx, 11, dt)
      c.sy = ap(c.sy, g.sy, 11, dt)
      c.lid = ap(c.lid, g.lid, 26, dt)
      c.tilt = ap(c.tilt, g.tilt, 7, dt)
      c.asym = ap(c.asym, g.asym, 8, dt)
      c.pop = ap(c.pop, g.pop, 16, dt)

      const drowsy = sleeping || dozing
      breath += dt * (drowsy ? 2.6 : 4.5)
      const b = Math.sin(breath) * (drowsy ? 0.03 : 0.012)
      const st = clamp(P.lift.v * 0.0006, -0.1, 0.1)
      render(P.lift.x, (1 - st * 0.5) * (1 + b), (1 + st) * (1 - b * 0.6))

      const squash = 1 + (1 - c.lid) * 0.18
      const put = (eye: SVGRectElement, ecx: number, bias: number) => {
        const w = EYE.wid * c.sx * c.pop * squash * (1 + bias)
        const h = Math.max(EYE.len * c.sy * c.lid * c.pop * (1 + bias), 3.5)
        eye.setAttribute("x", (-w / 2).toFixed(2))
        eye.setAttribute("y", (-h / 2).toFixed(2))
        eye.setAttribute("width", w.toFixed(2))
        eye.setAttribute("height", h.toFixed(2))
        eye.setAttribute("rx", (Math.min(w, h) / 2).toFixed(2))
        eye.setAttribute("transform", `translate(${ecx.toFixed(2)} ${CENTER.y})`)
      }
      put(eyeL, CENTER.x - SEP, 0)
      put(eyeR, CENTER.x + SEP, c.asym)
      eyes.setAttribute(
        "transform",
        `translate(${c.gx.toFixed(2)} ${c.gy.toFixed(2)}) rotate(${c.tilt.toFixed(2)} 128 128)`,
      )

      let text = ""
      let opacity = 0
      let place = ""
      if (drowsy) {
        zt = (zt + dt / 2.4) % 1
        text = "z"
        opacity = Math.sin(zt * Math.PI)
        place = `translate(${(196 + zt * 30).toFixed(1)} ${(40 - zt * 80).toFixed(1)}) scale(${(0.7 + zt * 0.5).toFixed(3)})`
      } else if (now < mark.from + mark.for) {
        zt = 0
        const t = (now - mark.from) / mark.for
        text = mark.text
        opacity = t < 0.15 ? t / 0.15 : t > 0.7 ? (1 - t) / 0.3 : 1
        place = `translate(204 ${(28 - t * 26).toFixed(1)}) rotate(12) scale(${(0.85 + t * 0.2).toFixed(3)})`
      } else zt = 0
      if (text && text !== glyph) {
        glyph = text
        z.textContent = text
      }
      z.setAttribute("opacity", opacity.toFixed(3))
      if (place) z.setAttribute("transform", place)

      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      for (const id of timeouts) clearTimeout(id)
      window.removeEventListener("pointermove", onPointerMove)
      popup.removeEventListener("keydown", onKeyDown)
      head.removeEventListener("pointerenter", onEnter)
      head.removeEventListener("pointerleave", onLeave)
      head.removeEventListener("pointerdown", onDown)
      controller.current = null
    }
  }, [])

  useEffect(() => {
    controller.current?.query(query, empty)
  }, [query, empty])

  const eye = (cx: number, ref: typeof eyeLRef) => (
    <rect
      ref={ref}
      x="-18"
      y="-29"
      width="36"
      height="58"
      rx="18"
      fill="#000"
      transform={`translate(${cx} ${CENTER.y})`}
    />
  )

  return (
    <div ref={rootRef} aria-hidden {...stylex.props(styles.anchor)}>
      <svg
        ref={headRef}
        viewBox="0 0 256 256"
        xmlns="http://www.w3.org/2000/svg"
        fill="currentColor"
        {...stylex.props(styles.head)}
      >
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="256" height="256">
          <rect width="256" height="256" fill="#fff" />
          <g ref={eyesRef}>
            {eye(CENTER.x - SEP, eyeLRef)}
            {eye(CENTER.x + SEP, eyeRRef)}
          </g>
        </mask>
        <path
          d={HEAD_PATH}
          transform="translate(128 128) scale(0.94) translate(-128 -128)"
          {...stylex.props(styles.sclera)}
        />
        <path d={HEAD_PATH} mask={`url(#${maskId})`} />
        <text
          ref={zRef}
          opacity="0"
          fontSize="72"
          fontWeight="600"
          textAnchor="middle"
          fontFamily="var(--font-sans)"
        >
          z
        </text>
      </svg>
    </div>
  )
}
