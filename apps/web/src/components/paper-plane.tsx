import { useEffect, useRef, type RefObject } from "react"
import * as stylex from "@stylexjs/stylex"
import { CURSOR_COLOR, CURSORS, type Vec } from "@/components/assembly/contract"
import { CURSOR_SHAPE, piecePath, poseTransform } from "@/components/assembly/geometry"

const PATH = piecePath(CURSOR_SHAPE)
const SIZE = 12
const SPEED = 200
const SLOW = 0.45
const ORBIT = 20
const MARGIN = 24
const STEP = 2
const BANK = 0.35
const FIRST: [number, number] = [5000, 9000]
const EVERY: [number, number] = [30000, 60000]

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
const heading = (a: DOMPoint, b: DOMPoint) => Math.atan2(b.y - a.y, b.x - a.x)
const wrap = (r: number) => Math.atan2(Math.sin(r), Math.cos(r))

function route(sky: DOMRect, mark: DOMRect) {
  const fx = mark.left - sky.left + mark.width / 2
  const fy = mark.top - sky.top + mark.height / 2
  const over = Math.random() < 0.5
  const py = over ? fy - ORBIT : fy + ORBIT
  const sweep = over ? 0 : 1
  const arc = (y: number) => `A${ORBIT} ${ORBIT} 0 0 ${sweep} ${fx} ${y}`
  const enter = sky.height * rnd(0.25, 0.75)
  const leave = sky.height * rnd(0.25, 0.75)
  return [
    `M${sky.width + MARGIN} ${enter}`,
    `C${Math.max(sky.width * 0.6, fx + ORBIT * 2.5)} ${enter} ${fx + ORBIT * 2.5} ${py} ${fx} ${py}`,
    arc(2 * fy - py),
    arc(py),
    `C${fx - ORBIT * 1.5} ${py} ${-MARGIN / 2} ${leave} ${-MARGIN} ${leave}`,
  ].join("")
}

export function PaperPlane({
  around,
  watch,
}: {
  around: RefObject<Element | null>
  watch?: RefObject<Vec | null>
}) {
  const svgRef = useRef<SVGSVGElement>(null)
  const trackRef = useRef<SVGPathElement>(null)
  const planeRef = useRef<SVGPathElement>(null)

  useEffect(() => {
    const svg = svgRef.current
    const track = trackRef.current
    const plane = planeRef.current
    if (!svg || !track || !plane) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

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

    const launch = () => {
      const mark = around.current?.getBoundingClientRect()
      if (document.hidden || !mark || mark.width === 0) return schedule(EVERY)
      track.setAttribute("d", route(svg.getBoundingClientRect(), mark))
      const pilot = CURSORS[Math.floor(Math.random() * CURSORS.length)] ?? CURSORS[0]
      plane.setAttribute("fill", CURSOR_COLOR[pilot])
      plane.setAttribute("opacity", "1")
      const length = track.getTotalLength()
      const dir = Math.random() < 0.5 ? 1 : -1
      let run = 0
      let turn = 0
      let last = performance.now()

      const frame = (now: number) => {
        run += (Math.min(now - last, 50) / 1000) * SPEED * (1 - SLOW * turn)
        last = now
        if (run > length) return land()
        const s = dir > 0 ? run : length - run
        const at = track.getPointAtLength(s)
        const behind = track.getPointAtLength(s - dir * STEP)
        const ahead = track.getPointAtLength(s + dir * STEP)
        const bend = Math.abs(wrap(heading(at, ahead) - heading(behind, at)))
        turn = Math.min(1, (bend * ORBIT) / STEP)
        const angle = (heading(behind, ahead) * 180) / Math.PI + 90
        plane.setAttribute(
          "transform",
          `${poseTransform({ x: at.x, y: at.y, angle, size: SIZE })} scale(${(1 - BANK * turn).toFixed(3)} 1)`,
        )
        if (watch) {
          const box = svg.getBoundingClientRect()
          watch.current = { x: box.left + at.x, y: box.top + at.y }
        }
        raf = requestAnimationFrame(frame)
      }
      raf = requestAnimationFrame(frame)
    }

    schedule(FIRST)
    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(raf)
      if (watch) watch.current = null
    }
  }, [around, watch])

  return (
    <svg ref={svgRef} aria-hidden {...stylex.props(styles.sky)}>
      <path ref={trackRef} fill="none" />
      <path ref={planeRef} d={PATH} opacity={0} />
    </svg>
  )
}
