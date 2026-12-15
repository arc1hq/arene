import { useId, type ReactNode } from "react"
import { ArrowRightIcon } from "@phosphor-icons/react/dist/csr/ArrowRight"
import * as stylex from "@stylexjs/stylex"
import type { Kind } from "@/lib/theme-effects"

const styles = stylex.create({
  arrow: (angle: number) => ({ rotate: `${angle}deg` }),
})

export function ArrowGlyph({ angle }: { angle: number }) {
  return <ArrowRightIcon aria-hidden {...stylex.props(styles.arrow(angle))} />
}

const tiles = Array.from({ length: 6 }, (_, i) => {
  const column = i % 3
  const row = Math.floor(i / 3)
  const side = Math.max(2.8 - 0.75 * (column + 1 - row), 0.6)
  return { x: 3 + (column + 0.5) * (10 / 3) - side / 2, y: 4 + (row + 0.5) * 4 - side / 2, side }
})

function effectMarks(kind: Kind): ReactNode {
  switch (kind) {
    case "shape":
      return <circle cx="3" cy="12" r="7" />
    case "clock":
      return <path d="M8 8V-2A10 10 0 0 1 15.07 15.07Z" />
    case "wipe":
      return <path d="M0 0H10L6.5 16H0Z" />
    case "blinds":
      return [2.6, 1.8, 1].map((width, i) => (
        <rect key={width} x={3 + (i * 10) / 3} y="0" width={width} height="16" />
      ))
    case "tiles":
      return tiles.map((tile, i) => (
        <rect key={i} x={tile.x} y={tile.y} width={tile.side} height={tile.side} rx="0.4" />
      ))
    case "curtain":
      return <rect x="6" y="0" width="4" height="16" />
    case "slide":
      return (
        <>
          <rect x="0" y="0" width="8" height="16" />
          <path d="M10.5 6.25 12.25 8 10.5 9.75" fill="none" stroke="currentColor" />
        </>
      )
  }
}

export function EffectGlyph({ kind }: { kind: Kind }) {
  const id = `${useId().replace(/[^\w-]/g, "")}-inner`
  return (
    <svg viewBox="0 0 16 16" aria-hidden fill="currentColor">
      <defs>
        <clipPath id={id}>
          <rect x="3" y="4" width="10" height="8" rx="1" />
        </clipPath>
      </defs>
      <rect x="1.5" y="2.5" width="13" height="11" rx="2.5" fill="none" stroke="currentColor" />
      <g clipPath={`url(#${id})`}>{effectMarks(kind)}</g>
    </svg>
  )
}

const shapePaths = {
  circle: "M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Z",
  square: "M2.5 2.5h11v11h-11Z",
  diamond: "M8 1 15 8 8 15 1 8Z",
  hexagon: "M8 1 14 4.5v7L8 15 2 11.5v-7Z",
  heart:
    "M8 14C3.5 11 1 8.5 1 5.5 1 3.3 2.7 1.8 4.6 1.8c1.4 0 2.6.7 3.4 1.9.8-1.2 2-1.9 3.4-1.9 1.9 0 3.6 1.5 3.6 3.7 0 3-2.5 5.5-7 8.5Z",
}

export function ShapeGlyph({ shape }: { shape: keyof typeof shapePaths }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden fill="currentColor">
      <path d={shapePaths[shape]} />
    </svg>
  )
}

function bezier(a: number, b: number, t: number) {
  return 3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t ** 2 * b + t ** 3
}

function curvePoints(easing: string): [number, number][] {
  const numbers = (easing.match(/-?[\d.]+/g) ?? []).map(Number)
  if (easing.startsWith("cubic-bezier")) {
    const [x1 = 0, y1 = 0, x2 = 1, y2 = 1] = numbers
    return Array.from({ length: 49 }, (_, i) => [bezier(x1, x2, i / 48), bezier(y1, y2, i / 48)])
  }
  if (easing.startsWith("linear(")) {
    return numbers.map((value, i) => [i / (numbers.length - 1), value])
  }
  if (easing.startsWith("steps")) {
    const count = numbers[0] ?? 1
    return Array.from({ length: count }, (_, i) => {
      const value = i / (count - 1)
      return [
        [i / count, value],
        [(i + 1) / count, value],
      ] as [number, number][]
    }).flat()
  }
  return [
    [0, 0],
    [1, 1],
  ]
}

export function CurveGlyph({ easing }: { easing: string }) {
  const points = curvePoints(easing)
    .map(([x, y]) => `${(1.5 + x * 13).toFixed(2)},${(12.5 - y * 9).toFixed(2)}`)
    .join(" ")
  return (
    <svg viewBox="0 0 16 16" aria-hidden fill="none">
      <polyline
        points={points}
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
