export type Point = { x: number; y: number }
export type Size = { width: number; height: number }
type Frames = Record<string, string[] | number[]>
export type Layers = { new?: Frames; old?: Frames }
export type Timing = { duration: number; easing: string; reverse: boolean }

let running: ViewTransition | undefined
let pending: boolean | undefined

export function isDark() {
  if (pending !== undefined) return pending
  const root = document.documentElement
  if (root.classList.contains("dark")) return true
  if (root.classList.contains("light")) return false
  return matchMedia("(prefers-color-scheme: dark)").matches
}

export function runThemeTransition(
  layers: Layers,
  timing: Timing,
  dark: boolean,
  apply: () => void,
) {
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    apply()
    return
  }

  running?.skipTransition()
  const root = document.documentElement
  const backwards = timing.reverse && !dark
  const played: Layers = backwards ? { new: layers.old, old: layers.new } : layers
  root.dataset.themeTransition = played.new ? "new" : "old"

  const transition = document.startViewTransition(apply)
  running = transition
  pending = dark
  const animations: Animation[] = []

  transition.ready
    .then(() => {
      for (const layer of ["new", "old"] as const) {
        const frames = played[layer]
        if (!frames) continue
        const animation = root.animate(frames, {
          duration: timing.duration,
          easing: timing.easing,
          direction: backwards ? "reverse" : "normal",
          fill: "both",
          pseudoElement: `::view-transition-${layer}(root)`,
        })
        animations.push(animation)
      }
    })
    .catch(() => {})

  void transition.finished.finally(() => {
    for (const animation of animations) animation.cancel()
    if (running !== transition) return
    running = undefined
    pending = undefined
    delete root.dataset.themeTransition
  })
}
