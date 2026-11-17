import { useEffect, useId, useRef, type RefObject } from "react"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"

const WAKE = { x: 185.16, y: 95 }
const CENTER = { x: 128, y: 126 }
const SEP = 30
export const HEAD_PATH = "M250 128L189 22.345L67 22.345L6 128L67 233.655L189 233.655Z"

export const MOODS = {
  neutral: { sx: 1, sy: 1, tilt: 0, asym: 0 },
  curious: { sx: 1.06, sy: 1.1, tilt: -8, asym: 0.16 },
  excited: { sx: 1.14, sy: 1.2, tilt: 0, asym: 0 },
  squint: { sx: 1.1, sy: 0.4, tilt: 4, asym: 0.05 },
  sleepy: { sx: 0.98, sy: 0.44, tilt: 2, asym: 0 },
  asleep: { sx: 1.06, sy: 0.12, tilt: 5, asym: 0 },
} as const

const MOOD_CYCLE: [keyof typeof MOODS, ...(keyof typeof MOODS)[]] = [
  "neutral",
  "curious",
  "excited",
  "squint",
  "neutral",
  "sleepy",
]

const rnd = (a: number, b: number) => a + Math.random() * (b - a)
const clamp1 = (v: number) => Math.max(-1, Math.min(1, v))

const ap = (cur: number, tgt: number, k: number, dt: number) =>
  cur + (tgt - cur) * (1 - Math.exp(-k * dt))

const SLEEP_AFTER = 12000
const DIZZY_BOOPS = 5
const DIZZY_WINDOW = 2000

const styles = stylex.create({
  interactive: { cursor: "pointer", touchAction: "manipulation", userSelect: "none" },
})

export function CarbonFace({
  xstyle,
  delay = 900,
  interactive = false,
  watch,
}: {
  xstyle?: StyleXStyles
  delay?: number
  interactive?: boolean
  watch?: RefObject<{ x: number; y: number } | null>
}) {
  const maskId = useId()
  const svgRef = useRef<SVGSVGElement>(null)
  const eyeLRef = useRef<SVGRectElement>(null)
  const eyeRRef = useRef<SVGRectElement>(null)
  const eyesRef = useRef<SVGGElement>(null)
  const headRef = useRef<SVGGElement>(null)

  useEffect(() => {
    const svg = svgRef.current
    const eyeL = eyeLRef.current
    const eyeR = eyeRRef.current
    const eyes = eyesRef.current
    const head = headRef.current
    if (!svg || !eyeL || !eyeR || !eyes || !head) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const settle = (eye: SVGRectElement, x: number) => {
        eye.setAttribute("x", "-18")
        eye.setAttribute("y", "-29")
        eye.setAttribute("width", "36")
        eye.setAttribute("height", "58")
        eye.setAttribute("rx", "18")
        eye.setAttribute("transform", `translate(${x} ${CENTER.y})`)
      }
      settle(eyeL, CENTER.x - SEP)
      settle(eyeR, CENTER.x + SEP)
      return
    }

    const t = { cx: WAKE.x, cy: WAKE.y, sep: 0, rot: -30, len: 64, wid: 30 }
    const c = { ...t, gx: 0, gy: 0, sx: 1, sy: 1, lid: 1, tilt: 0, asym: 0, pop: 1, hop: 0 }
    const g = { gx: 0, gy: 0, sx: 1, sy: 1, lid: 1, tilt: 0, asym: 0, pop: 1, hop: 0 }

    let phase = 0
    const t0 = performance.now()
    let now = t0
    let last = 0
    let blinkAt = Infinity
    let gazeAt = Infinity
    let moodAt = Infinity
    let pgx = 0
    let pgy = 0
    let vx = 0
    let vy = 0
    let raf = 0
    let hovered = false
    let sleeping = false
    let lastActive = t0
    let dizzyUntil = 0
    let boops: number[] = []
    let breath = 0
    let breathDepth = 0.009
    let watching = false
    const timeouts = new Set<ReturnType<typeof setTimeout>>()

    const after = (ms: number, fn: () => void) => {
      const id = setTimeout(() => {
        timeouts.delete(id)
        fn()
      }, ms)
      timeouts.add(id)
    }

    const setMood = (m: keyof typeof MOODS) => {
      const d = MOODS[m]
      g.sx = d.sx
      g.sy = d.sy
      g.tilt = d.tilt
      g.asym = d.asym
    }
    const wander = () => {
      const r = rnd(0, 15)
      const a = rnd(0, Math.PI * 2)
      g.gx = Math.cos(a) * r
      g.gy = Math.sin(a) * r * 0.7
      gazeAt = now + rnd(700, 2400)
    }
    const blink = (double: boolean) => {
      g.lid = 0.05
      after(90, () => (g.lid = 1))
      if (double)
        after(210, () => {
          g.lid = 0.05
          after(80, () => (g.lid = 1))
        })
      blinkAt = now + rnd(2200, 6000)
    }
    const pop = () => {
      g.pop = 1.22
      after(130, () => (g.pop = 1))
    }
    const lookAt = (x: number, y: number, near = false) => {
      const r = svg.getBoundingClientRect()
      const reach = near ? r.width : 240
      g.gx = clamp1((x - (r.left + r.width / 2)) / reach) * 16
      g.gy = clamp1((y - (r.top + r.height / 2)) / reach) * 11
      gazeAt = now + 3200
    }
    const wake = () => {
      sleeping = false
      pop()
      blink(true)
      setMood("curious")
      moodAt = now + 1600
      gazeAt = now + 700
    }
    const stir = () => {
      lastActive = now
      if (sleeping) wake()
    }

    const onPointerMove = (e: PointerEvent) => {
      if (phase < 2) return
      if (interactive) stir()
      lookAt(e.clientX, e.clientY)
    }
    window.addEventListener("pointermove", onPointerMove, { passive: true })

    const listeners: (() => void)[] = []
    const on = <K extends keyof GlobalEventHandlersEventMap>(
      target: Pick<SVGSVGElement, "addEventListener" | "removeEventListener">,
      type: K,
      fn: (e: GlobalEventHandlersEventMap[K]) => void,
      passive = true,
    ) => {
      target.addEventListener(type, fn, { passive })
      listeners.push(() => target.removeEventListener(type, fn))
    }
    if (interactive) {
      on(svg, "pointerenter", () => {
        hovered = true
        if (phase < 2 || sleeping) return
        setMood("excited")
        moodAt = Infinity
      })
      on(svg, "pointerleave", () => {
        hovered = false
        moodAt = now + 500
      })
      on(
        svg,
        "pointerdown",
        (e: PointerEvent) => {
          e.preventDefault()
          if (phase < 2) return
          if (sleeping) return stir()
          lastActive = now
          boops = [...boops.filter((at) => now - at < DIZZY_WINDOW), now]
          pop()
          g.hop = -14
          after(140, () => (g.hop = 0))
          if (boops.length >= DIZZY_BOOPS) {
            boops = []
            dizzyUntil = now + 1400
            setMood("squint")
            moodAt = now + 1600
            return
          }
          setMood("squint")
          after(240, () => setMood(hovered ? "excited" : "neutral"))
          moodAt = hovered ? Infinity : now + 1200
        },
        false,
      )
      on(window, "keydown", stir)
      on(window, "wheel", stir)
      on(window, "touchstart", stir)
      on(document, "focusin", (e: FocusEvent) => {
        if (phase < 2 || !(e.target instanceof Element)) return
        stir()
        const r = e.target.getBoundingClientRect()
        lookAt(r.left + r.width / 2, r.top + r.height / 2)
      })
    }

    const frame = (ts: number) => {
      if (!last) last = ts
      const dt = Math.min((ts - last) / 1000, 0.05)
      last = ts
      now = ts
      const el = ts - t0

      if (phase === 0 && el > delay) {
        phase = 1
        t.cx = CENTER.x
        t.cy = CENTER.y
        t.sep = SEP
        t.rot = 0
        t.len = 58
        t.wid = 36
        pop()
      }
      if (phase === 1 && el > delay + 900) {
        phase = 2
        moodAt = 0
        gazeAt = 0
        blinkAt = now + 400
      }

      if (phase === 2 && interactive && !sleeping && now - lastActive > SLEEP_AFTER) {
        sleeping = true
        setMood("asleep")
        g.gx = 0
        g.gy = 7
      }

      if (phase === 2 && now < dizzyUntil) {
        const a = now / 85
        g.gx = Math.cos(a) * 13
        g.gy = Math.sin(a) * 9
        gazeAt = dizzyUntil + 400
      } else if (phase === 2 && !sleeping) {
        const seen = watch?.current
        if (seen && !watching) {
          setMood("curious")
          moodAt = now + 2600
        }
        watching = !!seen
        if (seen) lookAt(seen.x, seen.y, true)
        if (now > gazeAt) wander()
        if (now > moodAt) {
          setMood(MOOD_CYCLE[Math.floor(Math.random() * MOOD_CYCLE.length)] ?? MOOD_CYCLE[0])
          moodAt = now + rnd(2600, 6500)
        }
        if (now > blinkAt) blink(Math.random() < 0.28)
      }

      c.cx = ap(c.cx, t.cx, 7, dt)
      c.cy = ap(c.cy, t.cy, 7, dt)
      c.sep = ap(c.sep, t.sep, 14, dt)
      c.rot = ap(c.rot, t.rot, 11, dt)
      c.len = ap(c.len, t.len, 13, dt)
      c.wid = ap(c.wid, t.wid, 13, dt)
      c.gx = ap(c.gx, g.gx, 9, dt)
      c.gy = ap(c.gy, g.gy, 9, dt)
      c.sx = ap(c.sx, g.sx, 11, dt)
      c.sy = ap(c.sy, g.sy, 11, dt)
      c.lid = ap(c.lid, g.lid, 26, dt)
      c.tilt = ap(c.tilt, g.tilt, 7, dt)
      c.asym = ap(c.asym, g.asym, 8, dt)
      c.pop = ap(c.pop, g.pop, 16, dt)
      c.hop = ap(c.hop, g.hop, 16, dt)

      vx = ap(vx, (c.gx - pgx) / Math.max(dt, 0.001), 8, dt)
      vy = ap(vy, (c.gy - pgy) / Math.max(dt, 0.001), 8, dt)
      pgx = c.gx
      pgy = c.gy
      const sp = Math.min(Math.sqrt(vx * vx + vy * vy) / 260, 1)
      const hx = Math.abs(vx) / Math.max(Math.abs(vx) + Math.abs(vy), 1)
      const strX = 1 + sp * 0.2 * hx - sp * 0.1 * (1 - hx)
      const strY = 1 + sp * 0.2 * (1 - hx) - sp * 0.1 * hx
      const squash = 1 + (1 - c.lid) * 0.18

      const put = (eye: SVGRectElement, ecx: number, bias: number) => {
        const w = c.wid * c.sx * c.pop * strX * squash * (1 + bias)
        const h = Math.max(c.len * c.sy * c.lid * c.pop * strY * (1 + bias), 3.5)
        eye.setAttribute("x", (-w / 2).toFixed(2))
        eye.setAttribute("y", (-h / 2).toFixed(2))
        eye.setAttribute("width", w.toFixed(2))
        eye.setAttribute("height", h.toFixed(2))
        eye.setAttribute("rx", (Math.min(w, h) / 2).toFixed(2))
        eye.setAttribute(
          "transform",
          `translate(${ecx.toFixed(2)} ${c.cy.toFixed(2)}) rotate(${c.rot.toFixed(2)})`,
        )
      }
      put(eyeL, c.cx - c.sep, 0)
      put(eyeR, c.cx + c.sep, c.asym)

      eyes.setAttribute(
        "transform",
        `translate(${c.gx.toFixed(2)} ${c.gy.toFixed(2)}) rotate(${c.tilt.toFixed(2)} 128 128)`,
      )
      breath += dt * (sleeping ? 0.42 : 0.714)
      breathDepth = ap(breathDepth, sleeping ? 0.024 : 0.009, 2, dt)
      const breathe = phase >= 1 ? 1 + Math.sin(breath) * breathDepth : 1
      head.setAttribute(
        "transform",
        `translate(0 ${c.hop.toFixed(2)}) translate(128 128) scale(${breathe.toFixed(4)}) translate(-128 -128)`,
      )

      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("pointermove", onPointerMove)
      for (const remove of listeners) remove()
      for (const id of timeouts) clearTimeout(id)
    }
  }, [delay, interactive, watch])

  return (
    <svg
      ref={svgRef}
      data-slot="carbon-face"
      viewBox="0 0 256 256"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      {...stylex.props(interactive && styles.interactive, xstyle)}
      aria-hidden
    >
      <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="256" height="256">
        <rect width="256" height="256" fill="#fff" />
        <g ref={eyesRef}>
          <rect
            ref={eyeLRef}
            x="-15"
            y="-32"
            width="30"
            height="64"
            rx="15"
            fill="#000"
            transform={`translate(${WAKE.x} ${WAKE.y}) rotate(-30)`}
          />
          <rect
            ref={eyeRRef}
            x="-15"
            y="-32"
            width="30"
            height="64"
            rx="15"
            fill="#000"
            transform={`translate(${WAKE.x} ${WAKE.y}) rotate(-30)`}
          />
        </g>
      </mask>
      <g ref={headRef}>
        <path d={HEAD_PATH} mask={`url(#${maskId})`} />
      </g>
    </svg>
  )
}
