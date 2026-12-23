import { useRef, useState, type PointerEvent } from "react"
import * as stylex from "@stylexjs/stylex"
import { Field, FieldLabel, fieldStyles } from "@ui/base/field"
import {
  NumberField,
  NumberFieldInput,
  NumberFieldScrubArea,
  NumberFieldScrubAreaCursor,
} from "@ui/base/number-field"
import { states } from "@ui/theme/states"
import { color, space } from "@ui/theme/tokens.stylex"
import { defaultStudio } from "@/lib/theme-effects"

type Curve = [number, number, number, number]

export const curveOf = (easing: string) => {
  const cubic = easing.startsWith("cubic-bezier") ? easing : defaultStudio.timing.easing
  return (cubic.match(/-?[\d.]+/g) ?? []).map(Number) as Curve
}

export const cubicBezier = (curve: Curve) => `cubic-bezier(${curve.join(", ")})`

const styles = stylex.create({
  graph: {
    display: "block",
    width: "100%",
    height: "auto",
    touchAction: "none",
    userSelect: "none",
    backgroundImage: `radial-gradient(circle, ${color.border} 0.75px, transparent 1px)`,
    backgroundSize: `${space.s3} ${space.s3}`,
    backgroundPosition: "center",
  },
  guide: { stroke: color.border, strokeDasharray: "2 3" },
  arm: { stroke: color.mutedForeground },
  curve: { stroke: color.foreground },
  end: { fill: color.foreground },
  handle: { fill: color.surfaceContainer, stroke: color.foreground },
  active: { fill: color.foreground },
  fields: {
    display: "grid",
    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
    gap: space.s2,
  },
})

const left = 40
const bottom = 130
const unit = 100
const x = (value: number) => left + value * unit
const y = (value: number) => bottom - value * unit
const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)
const round = (value: number) => Math.round(value * 100) / 100

const across = { min: 0, max: 1 }
const along = { min: -0.3, max: 1.3 }
const axes = [
  { name: "x1", ...across },
  { name: "y1", ...along },
  { name: "x2", ...across },
  { name: "y2", ...along },
]

export function CurveEditor({
  curve,
  onChange,
}: {
  curve: Curve
  onChange: (curve: Curve) => void
}) {
  const graph = useRef<SVGSVGElement>(null)
  const [handle, setHandle] = useState<0 | 1 | null>(null)
  const [x1, y1, x2, y2] = curve

  const pointOf = (event: PointerEvent) => {
    const matrix = graph.current?.getScreenCTM()?.inverse()
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix)
    return [
      round(clamp((point.x - left) / unit, across.min, across.max)),
      round(clamp((bottom - point.y) / unit, along.min, along.max)),
    ] as const
  }

  const move = (which: 0 | 1, event: PointerEvent) => {
    const [px, py] = pointOf(event)
    onChange(which === 0 ? [px, py, x2, y2] : [x1, y1, px, py])
  }

  return (
    <>
      <div {...stylex.props(states.well)}>
        <svg
          ref={graph}
          viewBox="0 0 180 160"
          aria-hidden
          fill="none"
          {...stylex.props(styles.graph)}
          onPointerDown={(event) => {
            const [px, py] = pointOf(event)
            const which = Math.hypot(px - x1, py - y1) <= Math.hypot(px - x2, py - y2) ? 0 : 1
            event.currentTarget.setPointerCapture(event.pointerId)
            setHandle(which)
            move(which, event)
          }}
          onPointerMove={(event) => handle !== null && move(handle, event)}
          onPointerUp={() => setHandle(null)}
          onPointerCancel={() => setHandle(null)}
        >
          <path
            d={`M${x(0)} ${y(0)}H${x(1)}M${x(0)} ${y(1)}H${x(1)}`}
            {...stylex.props(styles.guide)}
          />
          <path
            d={`M${x(0)} ${y(0)}L${x(x1)} ${y(y1)}M${x(1)} ${y(1)}L${x(x2)} ${y(y2)}`}
            {...stylex.props(styles.arm)}
          />
          <path
            d={`M${x(0)} ${y(0)}C${x(x1)} ${y(y1)} ${x(x2)} ${y(y2)} ${x(1)} ${y(1)}`}
            strokeWidth="2.5"
            strokeLinecap="round"
            {...stylex.props(styles.curve)}
          />
          <circle cx={x(0)} cy={y(0)} r="2.5" {...stylex.props(styles.end)} />
          <circle cx={x(1)} cy={y(1)} r="2.5" {...stylex.props(styles.end)} />
          {([0, 1] as const).map((which) => (
            <circle
              key={which}
              cx={x(which ? x2 : x1)}
              cy={y(which ? y2 : y1)}
              r="5"
              strokeWidth="1.5"
              {...stylex.props(styles.handle, handle === which && styles.active)}
            />
          ))}
        </svg>
      </div>
      <div {...stylex.props(styles.fields)}>
        {axes.map(({ name, min, max }, i) => (
          <Field key={name}>
            <NumberField
              size="sm"
              value={curve[i]}
              min={min}
              max={max}
              step={0.01}
              format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
              onValueChange={(next) => {
                if (next === null) return
                const updated = [...curve] as Curve
                updated[i] = round(next)
                onChange(updated)
              }}
            >
              <NumberFieldScrubArea>
                <FieldLabel xstyle={fieldStyles.description}>{name}</FieldLabel>
                <NumberFieldScrubAreaCursor />
              </NumberFieldScrubArea>
              <NumberFieldInput />
            </NumberField>
          </Field>
        ))}
      </div>
    </>
  )
}
