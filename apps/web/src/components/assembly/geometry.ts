import type { Owner, PieceShape, Pose, Rect, Vec } from "./contract"

const PIECE_REF = 100
const SQRT3 = Math.sqrt(3)
const HEIGHT = (PIECE_REF * SQRT3) / 2
const HALF = PIECE_REF / 2
const TIP_ROUNDING = 0.3
const HANDLE = 0.55
const NOTCH = 0.25
const LOGO_VIEWBOX = 256
const LOGO_RADIUS = 122

export const CURSOR_SHAPE: PieceShape = { radius: 0.2, sag: 0.22 }
export const CURSOR_ANGLE = -26
export const CURSOR_SIZE = 24
export const SHARP_SHAPE: PieceShape = { radius: 0, sag: 0 }

const OPENING_SIDE = 32
export const CLUSTER = { grown: CURSOR_SIZE / (OPENING_SIDE / 2), spread: 7 }

type Cubic = [Vec, Vec, Vec, Vec]

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

function rotateVec(v: Vec, deg: number): Vec {
  const rad = (deg * Math.PI) / 180
  const cos = Math.cos(rad)
  const sin = Math.sin(rad)
  return { x: v.x * cos - v.y * sin, y: v.x * sin + v.y * cos }
}

function add(a: Vec, b: Vec): Vec {
  return { x: a.x + b.x, y: a.y + b.y }
}

function sub(a: Vec, b: Vec): Vec {
  return { x: a.x - b.x, y: a.y - b.y }
}

function scale(v: Vec, k: number): Vec {
  return { x: v.x * k, y: v.y * k }
}

function length(v: Vec) {
  return Math.hypot(v.x, v.y)
}

function unit(v: Vec): Vec {
  const len = length(v)
  return len === 0 ? { x: 0, y: 0 } : scale(v, 1 / len)
}

function toward(from: Vec, to: Vec, distance: number): Vec {
  return add(from, scale(unit(sub(to, from)), distance))
}

function mix(a: Vec, b: Vec, t: number): Vec {
  return { x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) }
}

function pointAt([p0, p1, p2, p3]: Cubic, t: number): Vec {
  const a = mix(p0, p1, t)
  const b = mix(p1, p2, t)
  const c = mix(p2, p3, t)
  return mix(mix(a, b, t), mix(b, c, t), t)
}

function tangentAt([p0, p1, p2, p3]: Cubic, t: number): Vec {
  const u = 1 - t
  return add(
    add(scale(sub(p1, p0), 3 * u * u), scale(sub(p2, p1), 6 * u * t)),
    scale(sub(p3, p2), 3 * t * t),
  )
}

function trim(curve: Cubic, t0: number, t1: number): Cubic {
  const start = pointAt(curve, t0)
  const end = pointAt(curve, t1)
  const span = (t1 - t0) / 3
  return [
    start,
    add(start, scale(tangentAt(curve, t0), span)),
    sub(end, scale(tangentAt(curve, t1), span)),
    end,
  ]
}

function paramAtChord(curve: Cubic, chord: number) {
  let lo = 0
  let hi = 1
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2
    if (length(sub(pointAt(curve, mid), curve[0])) < chord) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}

function mirror(v: Vec): Vec {
  return { x: -v.x, y: v.y }
}

function line(a: Vec, b: Vec): Cubic {
  return [a, mix(a, b, 1 / 3), mix(a, b, 2 / 3), b]
}

function corner(from: Vec, fromHandle: Vec, toHandle: Vec, to: Vec, legs: number): Cubic {
  return [
    from,
    add(from, scale(unit(fromHandle), legs * HANDLE)),
    add(to, scale(unit(toHandle), legs * HANDLE)),
    to,
  ]
}

function round(n: number) {
  return String(Math.round(n * 1000) / 1000 || 0)
}

function point(v: Vec) {
  return `${round(v.x)} ${round(v.y)}`
}

export function piecePath(shape: PieceShape): string {
  const tip = { x: 0, y: 0 }
  const right = { x: HALF, y: HEIGHT }
  const left = { x: -HALF, y: HEIGHT }
  const notch = { x: 0, y: HEIGHT * (1 - shape.sag) }
  const wing: Cubic = [right, mix(right, notch, 1 / 3), { x: HALF * NOTCH, y: notch.y }, notch]
  const tipLegs = shape.radius * TIP_ROUNDING * PIECE_REF
  const backLegs = shape.radius * PIECE_REF
  const t0 = backLegs === 0 ? 0 : paramAtChord(wing, backLegs)
  const rightEdge = trim(wing, t0, 1)
  const leftEdge = rightEdge.map(mirror).reverse() as Cubic
  const inward = scale(tangentAt(wing, t0), -1)

  const tipLeft = toward(tip, left, tipLegs)
  const tipRight = toward(tip, right, tipLegs)
  const rightTop = toward(right, tip, backLegs)
  const leftTop = toward(left, tip, backLegs)

  const segments: Cubic[] = [
    corner(tipLeft, sub(tip, left), sub(tip, right), tipRight, tipLegs),
    line(tipRight, rightTop),
    corner(rightTop, sub(right, tip), inward, rightEdge[0], backLegs),
    rightEdge,
    leftEdge,
    corner(leftEdge[3], mirror(inward), sub(left, tip), leftTop, backLegs),
    line(leftTop, tipLeft),
  ]

  return `M${point(tipLeft)}${segments
    .map(([, a, b, c]) => `C${point(a)} ${point(b)} ${point(c)}`)
    .join("")}Z`
}

export function poseTransform(p: Pose): string {
  const fixed = (n: number, digits: number) => String(Number(n.toFixed(digits)) || 0)
  return `translate(${fixed(p.x, 2)} ${fixed(p.y, 2)}) rotate(${fixed(p.angle, 2)}) scale(${fixed(p.size / PIECE_REF, 4)})`
}

export function pieceCentroid(p: Pose): Vec {
  return add({ x: p.x, y: p.y }, rotateVec({ x: 0, y: p.size / SQRT3 }, p.angle))
}

export function tipFromCentroid(centroid: Vec, angle: number, size: number): Vec {
  return sub(centroid, rotateVec({ x: 0, y: size / SQRT3 }, angle))
}

function outwardAngle(from: Vec, to: Vec) {
  return (Math.atan2(to.x - from.x, from.y - to.y) * 180) / Math.PI
}

export function openingTriangle(
  center: Vec,
  side: number,
): { vertices: [Vec, Vec, Vec]; midpoints: [Vec, Vec, Vec] } {
  const circumradius = side / SQRT3
  const topLeft = { x: center.x - side / 2, y: center.y - circumradius / 2 }
  const topRight = { x: center.x + side / 2, y: center.y - circumradius / 2 }
  const bottom = { x: center.x, y: center.y + circumradius }
  return {
    vertices: [topLeft, topRight, bottom],
    midpoints: [mix(topLeft, topRight, 0.5), mix(topRight, bottom, 0.5), mix(bottom, topLeft, 0.5)],
  }
}

export function openingPieces(center: Vec, side: number): [Pose, Pose, Pose] {
  const [a, b, c] = openingTriangle(center, side).vertices
  const pose = (v: Vec): Pose => ({
    x: v.x,
    y: v.y,
    angle: outwardAngle(center, v),
    size: side / 2,
  })
  return [pose(a), pose(b), pose(c)]
}

export function seedPath() {
  const { vertices } = openingTriangle({ x: 0, y: 0 }, OPENING_SIDE)
  return `M${vertices.map((p) => `${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join("L")}Z`
}

export function clusterPose(center: Vec, owner: Owner, scale: number, push: number): Pose {
  const base = openingPieces(center, OPENING_SIDE)[owner]
  const c0 = pieceCentroid(base)
  const dx = c0.x - center.x
  const dy = c0.y - center.y
  const len = Math.hypot(dx, dy)
  const reach = len * scale + push
  const centroid = { x: center.x + (dx / len) * reach, y: center.y + (dy / len) * reach }
  const size = base.size * scale
  return { ...tipFromCentroid(centroid, base.angle, size), angle: base.angle, size }
}

export function hexagonFrame(rect: Rect): { center: Vec; circumradius: number } {
  return {
    center: { x: rect.x + rect.w / 2, y: rect.y + rect.h / 2 },
    circumradius: (rect.w * LOGO_RADIUS) / LOGO_VIEWBOX,
  }
}

export function hexagonSlots(center: Vec, circumradius: number): Pose[] {
  return Array.from({ length: 6 }, (_, i) => ({
    x: center.x,
    y: center.y,
    angle: (180 + 60 * i) % 360,
    size: circumradius,
  }))
}
