import { blinds } from "./blinds"
import blindsSource from "./blinds.ts?raw"
import { clock } from "./clock"
import clockSource from "./clock.ts?raw"
import { curtain } from "./curtain"
import curtainSource from "./curtain.ts?raw"
import pointSource from "./point.ts?raw"
import type { Layers, Point, Size, Timing } from "./run"
import runSource from "./run.ts?raw"
import { shape } from "./shape"
import shapeSource from "./shape.ts?raw"
import { slide } from "./slide"
import slideSource from "./slide.ts?raw"
import { tiles } from "./tiles"
import tilesSource from "./tiles.ts?raw"
import transitionCss from "./transition.css?raw"
import { wipe } from "./wipe"
import wipeSource from "./wipe.ts?raw"

type Definition<Options> = {
  label: string
  run: (options: Options, size: Size, from: Point) => Layers
  source: string
  defaults: Options
}

const define = <Options>(definition: Definition<Options>) => ({
  ...definition,
  origin: definition.run.length > 2,
})

export const effects = {
  shape: define({
    label: "Shape",
    run: shape,
    source: shapeSource,
    defaults: { shape: "circle", softness: 0 },
  }),
  clock: define({
    label: "Clock",
    run: clock,
    source: clockSource,
    defaults: { blades: 1, clockwise: true },
  }),
  wipe: define({
    label: "Wipe",
    run: wipe,
    source: wipeSource,
    defaults: { angle: 0, softness: 120 },
  }),
  blinds: define({
    label: "Blinds",
    run: blinds,
    source: blindsSource,
    defaults: { slats: 8, vertical: true, stagger: 0.4 },
  }),
  tiles: define({
    label: "Tiles",
    run: tiles,
    source: tilesSource,
    defaults: { tile: 96, round: false, stagger: 0.6 },
  }),
  curtain: define({
    label: "Curtain",
    run: curtain,
    source: curtainSource,
    defaults: { vertical: true, close: false },
  }),
  slide: define({
    label: "Slide",
    run: slide,
    source: slideSource,
    defaults: { angle: 0, mode: "cover" },
  }),
}

export type Kind = keyof typeof effects
export type EffectOptions = { [K in Kind]: (typeof effects)[K]["defaults"] }

const anchors = {
  "top-left": [0, 0],
  top: [0.5, 0],
  "top-right": [1, 0],
  left: [0, 0.5],
  center: [0.5, 0.5],
  right: [1, 0.5],
  "bottom-left": [0, 1],
  bottom: [0.5, 1],
  "bottom-right": [1, 1],
} as const

export type Anchor = keyof typeof anchors

const spring = `linear(${Array.from({ length: 25 }, (_, i) => {
  const t = i / 24
  const value = 1 - Math.exp(-5 * t) * (Math.cos(5 * t) + Math.sin(5 * t))
  return i === 24 ? 1 : Number(value.toFixed(3))
}).join(", ")})`

export const easings = {
  "cubic-bezier(0.65, 0, 0.35, 1)": "Ease in out",
  "cubic-bezier(0.33, 1, 0.68, 1)": "Ease out",
  "cubic-bezier(0.32, 0, 0.67, 0)": "Ease in",
  linear: "Linear",
  [spring]: "Spring",
  "steps(6, jump-none)": "Stepped",
}

export type Studio = {
  kind: Kind
  origin: Anchor | "pointer"
  options: EffectOptions
  timing: Timing
}

export const defaultStudio: Studio = {
  kind: "shape",
  origin: "pointer",
  options: Object.fromEntries(
    Object.entries(effects).map(([kind, effect]) => [kind, effect.defaults]),
  ) as EffectOptions,
  timing: { duration: 700, easing: "cubic-bezier(0.65, 0, 0.35, 1)", reverse: false },
}

export const usesPointer = ({ kind, origin }: Studio) =>
  effects[kind].origin && origin === "pointer"

export function layersFor({ kind, options }: Studio, size: Size, from: Point) {
  const run = effects[kind].run as (options: unknown, size: Size, from: Point) => Layers
  return run(options[kind], size, from)
}

export function anchorPoint(anchor: Anchor, size: Size) {
  const [x, y] = anchors[anchor]
  return { x: size.width * x, y: size.height * y }
}

const body = (source: string) =>
  source
    .replace(/^import .*\n/gm, "")
    .replace(/^export /gm, "")
    .trim()

const literal = (value: object) =>
  `{ ${Object.entries(value)
    .map(([key, entry]) => `${key}: ${JSON.stringify(entry)}`)
    .join(", ")} }`

const axis = (fraction: number, length: string) =>
  fraction === 0 ? "0" : fraction === 1 ? length : `${length} / 2`

export function toggleSource(studio: Studio) {
  const { kind, origin, timing } = studio
  const effect = effects[kind]
  const pointer = usesPointer(studio)
  const type = `${kind[0]?.toUpperCase()}${kind.slice(1)}Options`
  const args = effect.run.length
  const call = [`options`, args > 1 && "size", args > 2 && "from"].filter(Boolean).join(", ")
  const from = !effect.origin
    ? []
    : pointer
      ? ["  const from = pointOf(event)"]
      : [
          `  const from = { x: ${axis(anchors[origin as Anchor][0], "innerWidth")}, y: ${axis(anchors[origin as Anchor][1], "innerHeight")} }`,
        ]

  const glue = [
    `const options: ${type} = ${literal(studio.options[kind])}`,
    "",
    "const timing: Timing = {",
    `  duration: ${timing.duration},`,
    `  easing: ${JSON.stringify(timing.easing)},`,
    `  reverse: ${timing.reverse},`,
    "}",
    "",
    `export function toggleTheme(${pointer ? "event: Click" : ""}) {`,
    "  const dark = !isDark()",
    ...(args > 1 ? ["  const size = { width: innerWidth, height: innerHeight }"] : []),
    ...from,
    `  runThemeTransition(${kind}(${call}), timing, dark, () => {`,
    "    const root = document.documentElement",
    '    root.classList.remove("light", "dark")',
    '    root.classList.add(dark ? "dark" : "light")',
    "  })",
    "}",
  ].join("\n")

  const joined = [glue, body(effect.source), pointer && body(pointSource), body(runSource)]
    .filter(Boolean)
    .join("\n\n")
  const ts = joined.replace(/^type (\w+) = (?:\{\n[\s\S]*?\n\}|.*)\n/gm, (line, name: string) =>
    joined.split(new RegExp(`\\b${name}\\b`)).length > 2 ? line : "",
  )

  return { ts: `${ts}\n`, css: transitionCss }
}
