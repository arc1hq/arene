import { readFile } from "node:fs/promises"
import path from "node:path"
import { parseTokens } from "../src/lib/token-source"

const TOKENS = path.resolve(import.meta.dirname, "../../../packages/ui/src/theme/tokens.stylex.ts")
const EXTENSION = "style.arene"
const MODES = ["light", "dark"] as const

type Mode = (typeof MODES)[number]
type Source = Map<string, Map<string, string>>
type Color = { colorSpace: "oklch" | "srgb"; components: number[]; alpha?: number }

const round = (value: number) => Math.round(value * 1e6) / 1e6

function splitArguments(css: string) {
  const parts: string[] = []
  let depth = 0
  let start = 0
  for (let index = 0; index < css.length; index++) {
    const char = css[index]
    if (char === "(") depth++
    else if (char === ")") depth--
    else if (char === "," && depth === 0) {
      parts.push(css.slice(start, index).trim())
      start = index + 1
    }
  }
  parts.push(css.slice(start).trim())
  return parts
}

const fraction = (value: string) =>
  value.endsWith("%") ? Number.parseFloat(value) / 100 : Number.parseFloat(value)

function colorResolver(colors: Map<string, string>) {
  const resolving = new Set<string>()

  const resolve = (name: string, mode: Mode): Color | undefined => {
    const css = colors.get(name)
    if (css === undefined) throw new Error(`tokens.stylex.ts: color.${name} is not defined`)
    if (resolving.has(name)) throw new Error(`tokens.stylex.ts: color.${name} refers to itself`)
    resolving.add(name)
    try {
      return parse(css, mode, name)
    } finally {
      resolving.delete(name)
    }
  }

  const parse = (raw: string, mode: Mode, name: string): Color | undefined => {
    const css = raw.trim()
    if (css === "currentColor") return undefined
    if (css === "transparent") return { colorSpace: "srgb", components: [0, 0, 0], alpha: 0 }

    const pair = /^light-dark\((.*)\)$/s.exec(css)?.[1]
    if (pair !== undefined) {
      const [light, dark, ...rest] = splitArguments(pair)
      if (!light || !dark || rest.length > 0) throw unsupported(name, css)
      return parse(mode === "light" ? light : dark, mode, name)
    }

    const reference = /^color\.(\w+)$/.exec(css)?.[1]
    if (reference) return resolve(reference, mode)

    const mix = /^color-mix\(in oklab,\s*(.+)\s+([\d.]+)%,\s*transparent\)$/s.exec(css)
    if (mix?.[1] && mix[2]) {
      const base = parse(mix[1], mode, name)
      if (!base) throw unsupported(name, css)
      return { ...base, alpha: round((base.alpha ?? 1) * (Number(mix[2]) / 100)) }
    }

    const oklch = /^oklch\(\s*([\d.]+%?)\s+([\d.]+)\s+([\d.]+)\s*(?:\/\s*([\d.]+%?)\s*)?\)$/.exec(
      css,
    )
    if (oklch?.[1] && oklch[2] && oklch[3]) {
      const color: Color = {
        colorSpace: "oklch",
        components: [round(fraction(oklch[1])), Number(oklch[2]), Number(oklch[3])],
      }
      return oklch[4] ? { ...color, alpha: round(fraction(oklch[4])) } : color
    }

    throw unsupported(name, css)
  }

  return resolve
}

const unsupported = (name: string, css: string) =>
  new Error(`tokens.stylex.ts: cannot express ${name} (${css}) as a DTCG value`)

function dimension(name: string, css: string) {
  if (css === "0") return { value: 0, unit: "px" }
  const match = /^(-?[\d.]+)(px|rem)$/.exec(css)
  if (!match?.[1] || !match[2]) throw unsupported(name, css)
  return { value: Number(match[1]), unit: match[2] }
}

function duration(name: string, css: string) {
  const match = /^([\d.]+)(ms|s)$/.exec(css)
  if (!match?.[1] || !match[2]) throw unsupported(name, css)
  return { value: Number(match[1]), unit: match[2] }
}

function ratio(name: string, css: string) {
  const division = /^calc\(\s*([\d.]+)\s*\/\s*([\d.]+)\s*\)$/.exec(css)
  if (division?.[1] && division[2]) return round(Number(division[1]) / Number(division[2]))
  if (/^[\d.]+$/.test(css)) return Number(css)
  throw unsupported(name, css)
}

function cubicBezier(name: string, css: string) {
  if (css.startsWith("linear(")) return undefined
  const match = /^cubic-bezier\(([^)]*)\)$/.exec(css)
  const points = match?.[1]?.split(",").map((value) => Number(value.trim())) ?? []
  if (points.length !== 4 || points.some(Number.isNaN)) throw unsupported(name, css)
  return points
}

function scale(
  source: Source,
  group: string,
  type: string,
  description: string,
  value: (name: string, css: string) => unknown,
) {
  const tokens = source.get(group)
  if (!tokens) throw new Error(`tokens.stylex.ts has no "${group}" group`)
  const entries = [...tokens].flatMap(([name, css]) => {
    const parsed = value(`${group}.${name}`, css)
    return parsed === undefined ? [] : [[name, { $value: parsed }] as const]
  })
  return { $type: type, $description: description, ...Object.fromEntries(entries) }
}

function colorGroup(source: Source) {
  const colors = source.get("color")
  if (!colors) throw new Error(`tokens.stylex.ts has no "color" group`)
  const resolve = colorResolver(colors)

  const entries = [...colors.keys()].flatMap((name) => {
    const [light, dark] = MODES.map((mode) => resolve(name, mode))
    if (!light || !dark) return []
    return [
      [name, { $value: light, $extensions: { [EXTENSION]: { modes: { light, dark } } } }] as const,
    ]
  })

  return {
    $type: "color",
    $description: `light-dark() pairs. $value is the light value; $extensions["${EXTENSION}"].modes holds both.`,
    ...Object.fromEntries(entries),
  }
}

export async function designTokens() {
  const groups = parseTokens(await readFile(TOKENS, "utf8"))
  const source: Source = new Map(
    Object.entries(groups).map(([group, tokens]) => [
      group,
      new Map(tokens.map(({ name, value }) => [name, value])),
    ]),
  )
  return {
    $description:
      "arene's design tokens in the Design Tokens Community Group format, generated from theme/tokens.stylex.ts.",
    color: colorGroup(source),
    radius: scale(source, "radius", "dimension", "Corner radii.", dimension),
    space: scale(source, "space", "dimension", "Padding and gap steps.", dimension),
    text: scale(source, "text", "dimension", "Font sizes. Pair each with its leading.", dimension),
    leading: scale(source, "leading", "number", "Unitless line heights, one per text size.", ratio),
    duration: scale(source, "duration", "duration", "Transition durations.", duration),
    ease: scale(source, "ease", "cubicBezier", "Easing curves.", cubicBezier),
  }
}
