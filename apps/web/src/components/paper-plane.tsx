import { useEffect, useRef, type RefObject } from "react"
import * as stylex from "@stylexjs/stylex"
import { CURSOR_COLOR, CURSORS, type Vec } from "@/components/assembly/contract"
import { CURSOR_SHAPE, piecePath, poseTransform } from "@/components/assembly/geometry"

const PATH = piecePath(CURSOR_SHAPE)
const SIZE = 13
const SPEED = 360
const MARGIN = 32
const BANK = 0.3
const FIRST: [number, number] = [5000, 9000]
const EVERY: [number, number] = [30000, 60000]

type Flight = {
  start: number
  dir: 1 | -1
  width: number
  y: number
  amp: number
  wave: number
  phase: number
}

const styles = stylex.create({
  sky: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    overflow: "hidden",
    pointerEvents: "none",
  },
})

const rnd = (a: number, b: number) => a + Math.random() * (b - a)

function pose(f: Flight, s: number) {
  const k = (2 * Math.PI) / f.wave
  const arg = k * s + f.phase
  const hx = f.dir
  const hy = f.amp * k * Math.cos(arg)
  return {
    x: f.dir > 0 ? s - MARGIN : f.width + MARGIN - s,
    y: f.y + f.amp * Math.sin(arg),
    angle: (Math.atan2(hy, hx) * 180) / Math.PI + 90,
    breadth: 1 - BANK * Math.abs(Math.sin(arg)),
  }
}

export function PaperPlane({ watch }: { watch?: RefObject<Vec | null> }) {
  const svgRef = useRef<SVGSVGElement>(null)
  const planeRef = useRef<SVGPathElement>(null)

  useEffect(() => {
    const svg = svgRef.current
    const plane = planeRef.current
    if (!svg || !plane || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let timer: ReturnType<typeof setTimeout> | undefined
    let raf = 0

    const schedule = ([min, max]: [number, number]) => {
      timer = setTimeout(launch, rnd(min, max))
    }

    const land = () => {
      plane.setAttribute("opacity", "0")
      if (watch) watch.current = null
      schedule(EVERY)
    }

    const fly = (f: Flight) => (now: number) => {
      const s = ((now - f.start) / 1000) * SPEED
      if (s > f.width + MARGIN * 2) return land()
      const { x, y, angle, breadth } = pose(f, s)
      plane.setAttribute(
        "transform",
        `${poseTransform({ x, y, angle, size: SIZE })} scale(${breadth.toFixed(3)} 1)`,
      )
      if (watch) {
        const box = svg.getBoundingClientRect()
        watch.current = { x: box.left + x, y: box.top + y }
      }
      raf = requestAnimationFrame(fly(f))
    }

    const launch = () => {
      if (document.hidden) return schedule(EVERY)
      const { width, height } = svg.getBoundingClientRect()
      const pilot = CURSORS[Math.floor(Math.random() * CURSORS.length)] ?? CURSORS[0]
      plane.setAttribute("fill", CURSOR_COLOR[pilot])
      plane.setAttribute("opacity", "1")
      raf = requestAnimationFrame(
        fly({
          start: performance.now(),
          dir: Math.random() < 0.5 ? 1 : -1,
          width,
          y: height * rnd(0.4, 0.6),
          amp: rnd(3, 7),
          wave: rnd(260, 480),
          phase: rnd(0, Math.PI * 2),
        }),
      )
    }

    schedule(FIRST)
    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(raf)
      if (watch) watch.current = null
    }
  }, [watch])

  return (
    <svg ref={svgRef} aria-hidden {...stylex.props(styles.sky)}>
      <path ref={planeRef} d={PATH} opacity={0} />
    </svg>
  )
}
