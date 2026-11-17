export type Vec = { x: number; y: number }
export type Rect = { x: number; y: number; w: number; h: number }
export type Pose = { x: number; y: number; angle: number; size: number }
export type PieceShape = { radius: number; sag: number }

export const CURSORS = ["ada", "rio", "june"] as const
export type CursorId = (typeof CURSORS)[number]
export type Owner = 0 | 1 | 2

export const PIECE_OWNERS = [0, 1, 2, 0, 1, 2] as const satisfies readonly Owner[]

export const BURSTS = { split: 8, seal: 12 } as const
export type BurstId = keyof typeof BURSTS

export const CURSOR_COLOR: Record<CursorId, string> = {
  ada: "light-dark(oklch(0.64 0.19 12), oklch(0.73 0.16 12))",
  rio: "light-dark(oklch(0.56 0.18 282), oklch(0.73 0.13 282))",
  june: "light-dark(oklch(0.6 0.13 232), oklch(0.79 0.1 224))",
}

export const CURSOR_INK: Record<CursorId, string> = {
  ada: "light-dark(oklch(1 0 0), oklch(0.18 0.02 12))",
  rio: "light-dark(oklch(1 0 0), oklch(0.18 0.02 282))",
  june: "light-dark(oklch(1 0 0), oklch(0.18 0.02 230))",
}

export const HALO = "oklch(1 0 0)"

export const TIMES = { split: 0.4, unfold: 0.12 } as const

export const SECTIONS = ["intro", "specimen", "links"] as const
export type SectionId = (typeof SECTIONS)[number]

export const SECTION_OWNERS: Record<SectionId, CursorId> = {
  intro: "ada",
  specimen: "june",
  links: "rio",
}

export const TARGETS = [
  "table",
  "title",
  "filter",
  "header",
  "sort",
  "row",
  "check",
  "hash",
  "changes",
  "when",
] as const
export type TargetId = (typeof TARGETS)[number]

export type Gesture = "pick" | "lift" | "sweep" | "double" | "lasso" | "tap" | "push" | "hover"

export const STEPS = [
  { id: "type", target: "table", cursor: "ada", gesture: "pick", change: "font  times → geist" },
  {
    id: "surface",
    target: "table",
    cursor: "june",
    gesture: "lift",
    change: "border  1px → raised",
  },
  {
    id: "title",
    target: "title",
    cursor: "rio",
    gesture: "double",
    change: "title  heading → label",
  },
  { id: "rules", target: "row", cursor: "rio", gesture: "sweep", change: "rules  grid → hairline" },
  {
    id: "header",
    target: "header",
    cursor: "ada",
    gesture: "double",
    change: "header  bold → muted",
  },
  { id: "sort", target: "sort", cursor: "rio", gesture: "tap", change: "label → sortable" },
  { id: "check", target: "check", cursor: "june", gesture: "tap", change: "native → checkbox" },
  { id: "hash", target: "hash", cursor: "ada", gesture: "double", change: "hash  serif → mono" },
  {
    id: "changes",
    target: "changes",
    cursor: "june",
    gesture: "lasso",
    change: "diff  text → +/−",
  },
  { id: "when", target: "when", cursor: "ada", gesture: "push", change: "align  left → right" },
  { id: "filter", target: "filter", cursor: "rio", gesture: "pick", change: "native → field" },
  {
    id: "hover",
    target: "row",
    cursor: "june",
    gesture: "hover",
    change: "hover  none → highlight",
  },
] as const satisfies readonly {
  id: string
  target: TargetId
  cursor: CursorId
  gesture: Gesture
  change: string
}[]
export type Step = (typeof STEPS)[number]
export type StepId = Step["id"]

export const ATTR = {
  still: "data-assembly-still",
  board: "data-assembly-board",
  world: "data-assembly-world",
  mark: "data-assembly-mark",
  seed: "data-assembly-seed",
  piece: "data-assembly-piece",
  buddy: "data-assembly-buddy",
  section: "data-assembly-section",
  target: "data-assembly-target",
  frame: "data-assembly-frame",
  frameSize: "data-assembly-frame-size",
  bubble: "data-assembly-bubble",
  bubbleText: "data-assembly-bubble-text",
  spark: "data-assembly-spark",
} as const

type AttrName = keyof typeof ATTR

export const attr = (name: AttrName, value: string | number = "") => ({ [ATTR[name]]: value })

export const select = (name: AttrName, value?: string) =>
  value === undefined ? `[${ATTR[name]}]` : `[${ATTR[name]}="${value}"]`
