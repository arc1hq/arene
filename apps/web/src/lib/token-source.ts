export type Token = { name: string; value: string }

export type TokenGroups = Record<string, Token[]>

const OPENERS = "([{"
const CLOSERS = ")]}"
const QUOTES = `"'\``
const GROUP = /export const (\w+) = stylex\.define(?:Vars|Consts)\(\{/g

function closingQuote(text: string, start: number) {
  for (let index = start + 1; index < text.length; index++) {
    if (text.charAt(index) === "\\") index++
    else if (text.charAt(index) === text.charAt(start)) return index
  }
  return text.length
}

function findTopLevel(text: string, from: number, match: (char: string, depth: number) => boolean) {
  let depth = 0
  for (let index = from; index < text.length; index++) {
    const char = text.charAt(index)
    if (QUOTES.includes(char)) {
      index = closingQuote(text, index)
      continue
    }
    if (OPENERS.includes(char)) depth++
    else if (CLOSERS.includes(char)) depth--
    if (match(char, depth)) return index
  }
  return -1
}

function splitTopLevel(text: string, separator: string) {
  const parts: string[] = []
  let start = 0
  let index = findTopLevel(text, 0, (char, depth) => depth === 0 && char === separator)
  while (index !== -1) {
    parts.push(text.slice(start, index))
    start = index + 1
    index = findTopLevel(text, start, (char, depth) => depth === 0 && char === separator)
  }
  parts.push(text.slice(start))
  return parts.map((part) => part.trim()).filter(Boolean)
}

function sourceValue(raw: string): string {
  const value = raw
    .trim()
    .replace(/^\(\)(?:\s*:\s*\w+)?\s*=>\s*/, "")
    .trim()
  if (value.startsWith("`")) return value.slice(1, -1).replace(/\$\{([^}]*)\}/g, "$1")
  if (value.startsWith('"') || value.startsWith("'")) return value.slice(1, -1)
  if (value.startsWith("{")) {
    return parseEntries(value.slice(1, -1))
      .map(({ name, value }) => (name === "default" ? value : `${value} at ${name}`))
      .join(", ")
  }
  return value.replace(/\s+/g, " ")
}

function parseEntries(body: string): Token[] {
  return splitTopLevel(body, ",").map((entry) => {
    const colon = findTopLevel(entry, 0, (char, depth) => depth === 0 && char === ":")
    const name = entry
      .slice(0, colon)
      .trim()
      .replace(/^["']|["']$/g, "")
    return { name, value: sourceValue(entry.slice(colon + 1)) }
  })
}

export function parseTokens(source: string): TokenGroups {
  const groups: TokenGroups = {}
  for (const { 0: opening, 1: group = "", index } of source.matchAll(GROUP)) {
    const start = index + opening.length
    const end = findTopLevel(source, start, (_, depth) => depth < 0)
    groups[group] = parseEntries(source.slice(start, end))
  }
  return groups
}

export function pickTokens(groups: TokenGroups, group: string, names?: string): Token[] {
  const tokens = groups[group]
  if (!tokens) throw new Error(`tokens.stylex.ts has no group "${group}"`)
  if (!names) return tokens
  return names
    .split(/\s+/)
    .filter(Boolean)
    .map((name) => {
      const token = tokens.find((candidate) => candidate.name === name)
      if (!token) throw new Error(`tokens.stylex.ts has no token ${group}.${name}`)
      return token
    })
}

export function findToken(groups: TokenGroups, group: string, name: string): Token {
  const [token] = pickTokens(groups, group, name)
  if (!token) throw new Error(`tokens.stylex.ts has no token ${group}.${name}`)
  return token
}

function schemeValues(value: string) {
  const pair = /^light-dark\((.*)\)$/s.exec(value)
  if (!pair) return { light: value, dark: value }
  const [light, dark] = splitTopLevel(pair[1] ?? "", ",")
  if (!light || !dark) throw new Error(`${value} is not a light-dark() pair`)
  return { light, dark }
}

export function milliseconds(value: string) {
  const ms = /^([\d.]+)ms$/.exec(value)
  if (!ms) throw new Error(`${value} is not a duration in ms`)
  return Number(ms[1])
}

export type Oklch = { l: number; c: number; h: number; alpha: number }
type Rgb = [number, number, number]
export type Scheme = "light" | "dark"

function parseOklch(value: string): Oklch {
  const match = /^oklch\(\s*([\d.]+%?)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+)%)?\s*\)$/.exec(
    value,
  )
  if (!match) throw new Error(`${value} is not an oklch colour`)
  const [, l = "", c, h, alpha] = match
  return {
    l: l.endsWith("%") ? Number.parseFloat(l) / 100 : Number(l),
    c: Number(c),
    h: Number(h),
    alpha: alpha === undefined ? 1 : Number(alpha) / 100,
  }
}

function toLinear({ l, c, h }: Oklch): Rgb {
  const a = c * Math.cos((h * Math.PI) / 180)
  const b = c * Math.sin((h * Math.PI) / 180)
  const lp = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const mp = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const sp = (l - 0.0894841775 * a - 1.291485548 * b) ** 3
  return [
    4.0767416621 * lp - 3.3077115913 * mp + 0.2309699292 * sp,
    -1.2684380046 * lp + 2.6097574011 * mp - 0.3413193965 * sp,
    -0.0041960863 * lp - 0.7034186147 * mp + 1.707614701 * sp,
  ]
}

const encode = (x: number) => {
  const v = Math.min(1, Math.max(0, x))
  return v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055
}

const decode = (x: number) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)

function over(top: Oklch, ground: Rgb): Rgb {
  const rgb = toLinear(top).map(encode)
  return ground.map((value, i) => (rgb[i] ?? 0) * top.alpha + value * (1 - top.alpha)) as Rgb
}

function luminance(rgb: Rgb) {
  const [r, g, b] = rgb.map(decode) as Rgb
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrastBetween(fg: Oklch, bg: Oklch) {
  const ground = over(bg, [1, 1, 1])
  const ink = over(fg, ground)
  const [high, low] = [luminance(ink), luminance(ground)].sort((x, y) => y - x) as [number, number]
  return (high + 0.05) / (low + 0.05)
}

function tokenColor(groups: TokenGroups, name: string, scheme: Scheme) {
  return parseOklch(schemeValues(findToken(groups, "color", name).value)[scheme])
}

export function tokenLightness(groups: TokenGroups, name: string, scheme: Scheme) {
  return tokenColor(groups, name, scheme).l
}

export function contrastRatio(groups: TokenGroups, fg: string, bg: string, scheme: Scheme) {
  return contrastBetween(tokenColor(groups, fg, scheme), tokenColor(groups, bg, scheme))
}
