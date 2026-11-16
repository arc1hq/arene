import { ATTR, select, type Rect, type Vec } from "./contract"

const SEEN_KEY = "carbon-assembly"
const SEEN = "seen"
const STILL_QUERY = "(prefers-reduced-motion: reduce), (width < 48rem)"

const STYLED = new Set(["fill", "stroke", "filter"])

export function rectIn(board: Element, el: Element): Rect {
  const b = board.getBoundingClientRect()
  const r = el.getBoundingClientRect()
  return { x: r.left - b.left, y: r.top - b.top, w: r.width, h: r.height }
}

export function staticMode() {
  if (typeof window === "undefined") return false
  return (
    window.matchMedia(STILL_QUERY).matches ||
    new URLSearchParams(window.location.search).has("static")
  )
}

export function seen() {
  try {
    return localStorage.getItem(SEEN_KEY) === SEEN
  } catch {
    return false
  }
}

export function markSeen() {
  try {
    localStorage.setItem(SEEN_KEY, SEEN)
  } catch {}
}

export const stillScript = `(function(){try{if(new URLSearchParams(location.search).has("static")||matchMedia(${JSON.stringify(STILL_QUERY)}).matches||localStorage.getItem(${JSON.stringify(SEEN_KEY)})===${JSON.stringify(SEEN)})document.documentElement.setAttribute(${JSON.stringify(ATTR.still)},"")}catch(e){}})();`

export const unstill = () => document.documentElement.removeAttribute(ATTR.still)

export type Writer = (el: Element, key: string, value: string) => void

export function createWriter(): Writer {
  const cache = new WeakMap<Element, Map<string, string>>()
  return (el, key, value) => {
    let entry = cache.get(el)
    if (!entry) cache.set(el, (entry = new Map()))
    if (entry.get(key) === value) return
    entry.set(key, value)
    if (key === "text") el.textContent = value
    else if (el instanceof SVGElement && !STYLED.has(key)) el.setAttribute(key, value)
    else (el as HTMLElement).style.setProperty(key, value)
  }
}

export function followMark(board: HTMLElement, world: HTMLElement | null) {
  let anchor: Rect | null = null
  let drift: Vec = { x: 0, y: 0 }
  const slot = () => board.querySelector(select("mark"))

  const observer = new ResizeObserver(() => {
    const el = slot()
    if (!anchor || !el || !world) return
    const now = rectIn(board, el)
    drift = { x: now.x - anchor.x, y: now.y - anchor.y }
    world.style.translate = `${drift.x}px ${drift.y}px`
  })
  observer.observe(board)

  return {
    anchor() {
      const el = slot()
      if (!el) return null
      anchor = rectIn(board, el)
      drift = { x: 0, y: 0 }
      if (world) world.style.translate = ""
      return anchor
    },
    drift: () => drift,
    stop: () => observer.disconnect(),
  }
}
