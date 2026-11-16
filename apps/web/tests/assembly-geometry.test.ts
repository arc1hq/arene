import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"
import type { Pose, Vec } from "../src/components/assembly/contract"
import {
  CURSOR_SHAPE,
  hexagonFrame,
  hexagonSlots,
  openingPieces,
  openingTriangle,
  pieceCentroid,
  piecePath,
  tipFromCentroid,
} from "../src/components/assembly/geometry"

const HEIGHT = 50 * Math.sqrt(3)
const LOCAL: Vec[] = [
  { x: 0, y: 0 },
  { x: 50, y: HEIGHT },
  { x: -50, y: HEIGHT },
]

function place(pose: Pose, v: Vec): Vec {
  const rad = (pose.angle * Math.PI) / 180
  const k = pose.size / 100
  return {
    x: pose.x + k * (v.x * Math.cos(rad) - v.y * Math.sin(rad)),
    y: pose.y + k * (v.x * Math.sin(rad) + v.y * Math.cos(rad)),
  }
}

function near(a: Vec, b: Vec, tolerance: number) {
  return Math.abs(a.x - b.x) <= tolerance && Math.abs(a.y - b.y) <= tolerance
}

function assertSameSet(actual: Vec[], expected: Vec[], tolerance: number) {
  assert.equal(actual.length, expected.length)
  for (const v of expected) {
    assert.ok(
      actual.some((a) => near(a, v, tolerance)),
      `${JSON.stringify(v)} not in ${JSON.stringify(actual)}`,
    )
  }
}

function commands(path: string) {
  return path.replace(/[^A-Za-z]/g, "")
}

function numbers(path: string) {
  return (path.match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number)
}

test("piecePath keeps one command sequence across shapes", () => {
  const shapes = [
    { radius: 0, sag: 0 },
    { radius: 0.1, sag: 0 },
    { radius: 0, sag: 0.3 },
    CURSOR_SHAPE,
    { radius: 0.25, sag: 0.4 },
  ]
  const expected = commands(piecePath(shapes[0]!))
  for (const shape of shapes) assert.equal(commands(piecePath(shape)), expected)
})

test("piecePath at zero is the exact triangle", () => {
  const values = numbers(piecePath({ radius: 0, sag: 0 }))
  const points: Vec[] = []
  for (let i = 0; i < values.length; i += 2) points.push({ x: values[i]!, y: values[i + 1]! })
  const ends = points.filter((_, i) => i % 3 === 0)
  for (const v of LOCAL) assert.ok(ends.some((end) => near(end, v, 1e-3)))
  const onEdge = (p: Vec) =>
    LOCAL.some((a, i) => {
      const b = LOCAL[(i + 1) % 3]!
      const t = ((p.x - a.x) * (b.x - a.x) + (p.y - a.y) * (b.y - a.y)) / 1e4
      return (
        t >= -1e-5 &&
        t <= 1 + 1e-5 &&
        near(p, { x: a.x + t * (b.x - a.x), y: a.y + t * (b.y - a.y) }, 1e-3)
      )
    })
  for (const p of points) assert.ok(onEdge(p), `${JSON.stringify(p)} is off the triangle`)
  for (let i = 0; i + 3 < points.length; i += 3) {
    const [from, a, b, to] = points.slice(i, i + 4) as [Vec, Vec, Vec, Vec]
    const cross = (p: Vec) => (to.x - from.x) * (p.y - from.y) - (to.y - from.y) * (p.x - from.x)
    assert.ok(Math.abs(cross(a)) < 0.1 && Math.abs(cross(b)) < 0.1, "segment is not straight")
  }
})

test("opening pieces cover the corner sub-triangles", () => {
  const center = { x: 600, y: 400 }
  const { vertices, midpoints } = openingTriangle(center, 240)
  const [top, right, left] = midpoints
  const corners = [
    [vertices[0], top, left],
    [vertices[1], top, right],
    [vertices[2], right, left],
  ]
  openingPieces(center, 240).forEach((pose, i) => {
    assertSameSet(
      LOCAL.map((v) => place(pose, v)),
      corners[i]!,
      1e-6,
    )
  })
})

test("centroid and tip invert each other", () => {
  for (const pose of openingPieces({ x: 600, y: 400 }, 240)) {
    const tip = tipFromCentroid(pieceCentroid(pose), pose.angle, pose.size)
    assert.ok(near(tip, pose, 1e-9))
  }
})

const head = readFileSync(new URL("../src/components/carbon-face.tsx", import.meta.url), "utf8")
const headPath = head.match(/HEAD_PATH = "([^"]+)"/)![1]!
const headValues = numbers(headPath)
const headVertices: Vec[] = Array.from({ length: headValues.length / 2 }, (_, i) => ({
  x: headValues[2 * i]!,
  y: headValues[2 * i + 1]!,
}))

test("hexagon slots reproduce the logo", () => {
  const { center, circumradius } = hexagonFrame({ x: 0, y: 0, w: 256, h: 256 })
  const slots = hexagonSlots(center, circumradius)
  assert.equal(slots.length, 6)
  assert.equal(headVertices.length, 6)
  for (const slot of slots) assert.ok(near(place(slot, LOCAL[0]!), { x: 128, y: 128 }, 0.01))
  const corners = slots.flatMap((slot) => [place(slot, LOCAL[1]!), place(slot, LOCAL[2]!)])
  assertSameSet(corners, [...headVertices, ...headVertices], 0.01)
  for (const corner of corners) assert.ok(headVertices.some((v) => near(v, corner, 0.01)))
  for (const corner of [LOCAL[1]!, LOCAL[2]!])
    assert.ok(Math.abs(place(slots[0]!, corner).y - 22.345) < 0.01)
})

test("hexagon slots tile without gaps", () => {
  const slots = hexagonSlots({ x: 600, y: 400 }, 90)
  const shared = slots.map((slot, i) => {
    const next = slots[(i + 1) % slots.length]!
    const mine = [place(slot, LOCAL[1]!), place(slot, LOCAL[2]!)]
    const theirs = [place(next, LOCAL[1]!), place(next, LOCAL[2]!)]
    const common = mine.filter((a) => theirs.some((b) => near(a, b, 1e-9)))
    assert.equal(common.length, 1)
    return common[0]!
  })
  for (let i = 0; i < shared.length; i++) {
    for (let j = i + 1; j < shared.length; j++) assert.ok(!near(shared[i]!, shared[j]!, 1e-6))
  }
  const angles = shared.map((v) => Math.atan2(v.y - 400, v.x - 600))
  for (let i = 0; i < angles.length; i++) {
    const step =
      ((angles[(i + 1) % angles.length]! - angles[i]! + 3 * Math.PI) % (2 * Math.PI)) - Math.PI
    assert.ok(step > 0, "slots are not clockwise")
  }
})
