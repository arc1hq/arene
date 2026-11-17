import { isDown, tipTarget } from "./actor"
import {
  CURSORS,
  PIECE_OWNERS,
  type CursorId,
  type Owner,
  type Pose,
  type Rect,
  type Vec,
} from "./contract"
import {
  arrive,
  clamp,
  critical,
  distance,
  minJerk,
  nearestAngle,
  smooth,
  spring,
  stepSpring,
  TICK,
  type Spring,
  type SpringConfig,
} from "./engine"
import {
  CLUSTER,
  clusterPose,
  CURSOR_ANGLE,
  CURSOR_SHAPE,
  CURSOR_SIZE,
  hexagonFrame,
  hexagonSlots,
  pieceCentroid,
  tipFromCentroid,
} from "./geometry"
import type { Script } from "./script"

type Flight = {
  t0: number
  t1: number
  split: number
  born: number
  hub: Vec
  drift: Vec
  rho0: number
  rho1: number
  gap: number
  alpha0: number
  sweep: number
  spread: number
  angle0: number
  size0: number
  size1: number
  radius0: number
  sag0: number
  breadth0: number
  mate: Owner
  tint: boolean
}

export type Piece = {
  owner: Owner
  x: Spring
  y: Spring
  angle: Spring
  size: Spring
  radius: Spring
  sag: Spring
  press: Spring
  breadth: Spring
  live: boolean
  tip: Vec
  velocity: Vec
  accel: Vec
  down: boolean
  flight: Flight | null
  mate: Owner
  blend: number
}

export type Buddy = {
  cursor: CursorId
  piece: Piece
  x: Spring
  y: Spring
  scale: Spring
  tilt: Spring
  lid: Spring
  lookX: Spring
  lookY: Spring
  smile: Spring
  perk: Spring
  cheering: boolean
}

type Leg = { sector: number; mate: Owner; depart: number }

const SPRINGS = {
  unfold: critical(170),
  grow: critical(240),
  follow: { stiffness: 430, damping: 37 },
  swing: { stiffness: 210, damping: 12.5 },
  press: { stiffness: 1100, damping: 42 },
  morph: critical(220),
  trail: { stiffness: 620, damping: 40 },
  tilt: { stiffness: 300, damping: 22 },
  look: critical(170),
  smile: critical(600),
  perk: critical(260),
  lid: critical(1400),
  pop: { stiffness: 420, damping: 27 },
  shrink: critical(380),
} satisfies Record<string, SpringConfig>

const NARROW = 0.8
const PRESSED = 0.82
const SWING_GAIN = 1.7e-4
const SWING_LIMIT = 26
const NOD = 70
const SMOOTHING = 18
const TRAIL = { x: 17, y: 26 }
const LOOK = 24
const LOOK_REACH = 30
const LOOK_LEAD = 0.12
const CHEER = 0.55
const CHEER_LID = 0.86
const CHEER_POP = 2.2
const CHEER_SPIN = 90
const BLINK = 0.11
const VANISH = -0.3
const BUDDY_DELAY = 0.2
const APPEAR = 0.9
const PRESS_LID = 0.8

const FLIGHT = {
  stagger: 0.06,
  split: 0.17,
  sweep: 1.8,
  orbit: 2.6,
  turn: 0.45,
  sharpen: 0.5,
  grow: 0.9,
  tint: 0.3,
  hover: 0.1,
  clack: 0.16,
}

const PERMUTATIONS: readonly (readonly [Owner, Owner, Owner])[] = [
  [0, 1, 2],
  [0, 2, 1],
  [1, 0, 2],
  [1, 2, 0],
  [2, 0, 1],
  [2, 1, 0],
]

const bearing = (hub: Vec, at: Vec) => (Math.atan2(hub.x - at.x, at.y - hub.y) * 180) / Math.PI

const centroidOf = (piece: Piece): Vec => ({ x: piece.x.x, y: piece.y.x })

function fly(f: Flight, t: number) {
  const u = clamp((t - f.t0) / (f.t1 - f.t0))
  const p = arrive(u)
  const swept = 1 - (1 - p) ** FLIGHT.sweep
  const parted = clamp((p - f.split) / (1 - f.split))
  const alpha = f.alpha0 + f.sweep * swept + f.spread * parted * (2 - parted)
  const shut = clamp((u - 1 + FLIGHT.clack) / FLIGHT.clack) ** 3
  const rho = f.rho1 + (f.rho0 - f.rho1) * (1 - p) + f.gap * minJerk(u / 0.4) * (1 - shut)
  const rad = (alpha * Math.PI) / 180
  const sharp = minJerk(u / FLIGHT.sharpen)
  return {
    x: f.hub.x - Math.sin(rad) * rho + f.drift.x * (1 - p),
    y: f.hub.y + Math.cos(rad) * rho + f.drift.y * (1 - p),
    angle: f.angle0 + (alpha - f.angle0) * minJerk(u / FLIGHT.turn),
    size: f.size0 + (f.size1 - f.size0) * minJerk(u / FLIGHT.grow),
    radius: f.radius0 * (1 - sharp),
    sag: f.sag0 * (1 - sharp),
    breadth: f.breadth0 + (1 - f.breadth0) * sharp,
    blend: f.tint ? smooth(f.born, f.born + FLIGHT.tint, t) : 0,
  }
}

export type Sim = ReturnType<typeof createSim>

export function createSim(center: Vec) {
  let script: Script | null = null
  let slots: Pose[] = []
  let hub: Vec = { x: 0, y: 0 }

  const clusterCentroid = (owner: Owner, scale: number, push: number) =>
    pieceCentroid(clusterPose(center, owner, scale, push))

  const freshPieces = () =>
    PIECE_OWNERS.map((owner, i): Piece => {
      const pose = clusterPose(center, owner, 1, 0)
      const c = pieceCentroid(pose)
      return {
        owner,
        x: spring(c.x),
        y: spring(c.y),
        angle: spring(pose.angle),
        size: spring(pose.size),
        radius: spring(0),
        sag: spring(0),
        press: spring(1),
        breadth: spring(1),
        live: i < 3,
        tip: { x: pose.x, y: pose.y },
        velocity: { x: 0, y: 0 },
        accel: { x: 0, y: 0 },
        down: false,
        flight: null,
        mate: owner,
        blend: 0,
      }
    })

  const freshBuddies = (leads: Piece[]) =>
    CURSORS.map((cursor, i): Buddy => {
      const piece = leads[i]!
      return {
        cursor,
        piece,
        x: spring(piece.tip.x + TRAIL.x),
        y: spring(piece.tip.y + TRAIL.y),
        scale: spring(0),
        tilt: spring(0),
        lid: spring(1),
        lookX: spring(0),
        lookY: spring(0),
        smile: spring(0),
        perk: spring(0),
        cheering: false,
      }
    })

  let pieces = freshPieces()
  let buddies = freshBuddies(pieces)
  let plan: Leg[] | null = null
  let t = 0

  const slotAngle = (k: number) => slots[k % 6]?.angle ?? 0
  const half = (k: number) => (nearestAngle(slotAngle(k), slotAngle(k + 1)) - slotAngle(k)) / 2
  const reach = (alpha: number, k: number) => nearestAngle(alpha, slotAngle(k) + half(k)) - alpha

  const chart = (gather: number): Leg[] => {
    const leads = pieces.slice(0, 3)
    const bearings = leads.map((piece) => bearing(hub, centroidOf(piece)))
    let best = { cost: Infinity, offset: 0, order: PERMUTATIONS[0]! }
    for (const offset of [0, 1]) {
      for (const order of PERMUTATIONS) {
        const cost = bearings.reduce((sum, a, i) => sum + reach(a, order[i]! * 2 + offset) ** 2, 0)
        if (cost < best.cost) best = { cost, offset, order }
      }
    }
    const { order, offset } = best
    const sectors = order.map((j) => j * 2 + offset)
    const lengths = leads.map((piece, i) => {
      const rho = distance(hub, centroidOf(piece))
      return rho + Math.abs((reach(bearings[i]!, sectors[i]!) * Math.PI) / 180) * rho
    })
    return order.map((j, i) => ({
      sector: sectors[i]!,
      mate: order.indexOf(((j + 1) % 3) as Owner) as Owner,
      depart: gather + lengths.filter((m) => m > lengths[i]!).length * FLIGHT.stagger,
    }))
  }

  const launch = (piece: Piece, leg: Leg, t1: number): [Flight, Flight] => {
    const at = centroidOf(piece)
    const t0 = leg.depart
    const alpha0 = bearing(hub, at)
    const born = t0 + FLIGHT.split
    const slot = slots[leg.sector % 6]!
    const size = slot.size
    const rho0 = Math.min(distance(hub, at), size * FLIGHT.orbit)
    const rad = (alpha0 * Math.PI) / 180
    const base = {
      t0,
      t1,
      split: arrive((born - t0) / (t1 - t0)),
      born,
      hub,
      drift: { x: at.x - hub.x + Math.sin(rad) * rho0, y: at.y - hub.y - Math.cos(rad) * rho0 },
      rho0,
      rho1: distance(hub, pieceCentroid(slot)),
      gap: size * FLIGHT.hover,
      alpha0,
      sweep: reach(alpha0, leg.sector),
      angle0: nearestAngle(alpha0, piece.angle.x),
      size0: piece.size.x,
      size1: size,
      radius0: piece.radius.x,
      sag0: piece.sag.x,
      breadth0: piece.breadth.x,
      mate: leg.mate,
    }
    return [
      { ...base, spread: -half(leg.sector), tint: false },
      { ...base, spread: half(leg.sector), tint: true },
    ]
  }

  const drive = (piece: Piece, centroid: Vec, cfg: SpringConfig, dt: number) => {
    stepSpring(piece.x, centroid.x, cfg, dt)
    stepSpring(piece.y, centroid.y, cfg, dt)
  }

  const morph = (piece: Piece, cfg: SpringConfig, dt: number) => {
    stepSpring(piece.radius, CURSOR_SHAPE.radius, cfg, dt)
    stepSpring(piece.sag, CURSOR_SHAPE.sag, cfg, dt)
    stepSpring(piece.breadth, NARROW, cfg, dt)
  }

  const swing = (piece: Piece, dt: number) => {
    const rx = piece.x.x - piece.tip.x
    const ry = piece.y.x - piece.tip.y
    const torque = rx * -piece.accel.y - ry * -piece.accel.x
    const offset = clamp(torque * SWING_GAIN, -SWING_LIMIT, SWING_LIMIT)
    stepSpring(piece.angle, nearestAngle(piece.angle.x, CURSOR_ANGLE + offset), SPRINGS.swing, dt)
  }

  const followTip = (piece: Piece, tip: Vec, cfg: SpringConfig, dt: number) => {
    const pose = { x: tip.x, y: tip.y, angle: piece.angle.x, size: piece.size.x }
    drive(piece, pieceCentroid(pose), cfg, dt)
  }

  const land = (piece: Piece, flight: Flight, now: number) => {
    const at = fly(flight, now)
    piece.x = spring(at.x)
    piece.y = spring(at.y)
    piece.angle = spring(at.angle)
    piece.size = spring(at.size)
    piece.radius = spring(at.radius)
    piece.sag = spring(at.sag)
    piece.breadth = spring(at.breadth)
    piece.press = spring(1)
    piece.mate = flight.mate
    piece.blend = at.blend
  }

  const steer = (piece: Piece, script: Script, now: number, dt: number) => {
    const track = script.tracks[CURSORS[piece.owner]]
    followTip(piece, tipTarget(track, now), SPRINGS.follow, dt)
    swing(piece, dt)
    stepSpring(piece.size, CURSOR_SIZE, SPRINGS.grow, dt)
    morph(piece, SPRINGS.morph, dt)
    const down = isDown(track, now)
    if (down && !piece.down) piece.angle.v += NOD
    piece.down = down
    stepSpring(piece.press, down ? PRESSED : 1, SPRINGS.press, dt)
  }

  const trackTip = (piece: Piece, dt: number) => {
    const tip = tipFromCentroid(centroidOf(piece), piece.angle.x, piece.size.x)
    const blend = 1 - Math.exp(-SMOOTHING * dt)
    const { velocity, accel } = piece
    const vx = velocity.x + ((tip.x - piece.tip.x) / dt - velocity.x) * blend
    const vy = velocity.y + ((tip.y - piece.tip.y) / dt - velocity.y) * blend
    accel.x += ((vx - velocity.x) / dt - accel.x) * blend
    accel.y += ((vy - velocity.y) / dt - accel.y) * blend
    velocity.x = vx
    velocity.y = vy
    piece.tip = tip
  }

  const stepPiece = (piece: Piece, now: number, dt: number) => {
    if (!script || now < script.split) {
      drive(piece, clusterCentroid(piece.owner, 1, 0), SPRINGS.unfold, dt)
    } else if (now < script.start) {
      drive(piece, clusterCentroid(piece.owner, CLUSTER.grown, CLUSTER.spread), SPRINGS.unfold, dt)
      stepSpring(piece.size, CURSOR_SIZE, SPRINGS.unfold, dt)
      morph(piece, SPRINGS.unfold, dt)
    } else if (piece.flight) {
      land(piece, piece.flight, now)
    } else {
      steer(piece, script, now, dt)
    }
    trackTip(piece, dt)
  }

  const focus = (buddy: Buddy, now: number): { at: Vec; listening: boolean } => {
    const { piece } = buddy
    if (!script || now < script.start) return { at: piece.tip, listening: false }
    const talk = script.bubbles.filter((b) => now >= b.t0 && now < b.t1).at(-1)
    const partner =
      talk?.cursor === buddy.cursor
        ? script.bubbles.find((b) => b.cursor !== buddy.cursor)?.cursor
        : talk?.cursor
    const other = partner && buddies[CURSORS.indexOf(partner)]
    if (other) {
      return { at: { x: other.x.x, y: other.y.x }, listening: talk?.cursor !== buddy.cursor }
    }
    return { at: tipTarget(script.tracks[buddy.cursor], now + LOOK_LEAD), listening: false }
  }

  const gaze = (buddy: Buddy, at: Vec, dt: number) => {
    const dx = at.x - buddy.x.x
    const dy = at.y - buddy.y.x
    const d = Math.hypot(dx, dy)
    const reach = d > 1 ? (clamp(d / LOOK_REACH) * LOOK) / d : 0
    const rad = (buddy.tilt.x * Math.PI) / 180
    const [cos, sin] = [Math.cos(rad), Math.sin(rad)]
    stepSpring(buddy.lookX, (dx * cos + dy * sin) * reach, SPRINGS.look, dt)
    stepSpring(buddy.lookY, (dy * cos - dx * sin) * reach, SPRINGS.look, dt)
  }

  const cheer = (buddy: Buddy, now: number, dt: number) => {
    const cheers = script?.tracks[buddy.cursor].cheers ?? []
    const at = cheers.filter((c) => now >= c && now < c + CHEER).at(-1)
    const cheering = at !== undefined
    if (cheering && !buddy.cheering) {
      buddy.scale.v += CHEER_POP
      buddy.tilt.v += (cheers.indexOf(at) % 2 ? 1 : -1) * CHEER_SPIN
    }
    buddy.cheering = cheering
    stepSpring(buddy.smile, cheering ? 1 : 0, SPRINGS.smile, dt)
    return cheering
  }

  const arrival = (now: number) => {
    if (!script) return 0
    const at = script.start + BUDDY_DELAY
    return smooth(at, at + APPEAR, now)
  }

  const stepBuddy = (buddy: Buddy, now: number, dt: number) => {
    const { piece } = buddy
    const gone = script !== null && now >= script.finale.gather
    stepSpring(buddy.scale, gone ? VANISH : arrival(now), gone ? SPRINGS.shrink : SPRINGS.pop, dt)
    stepSpring(buddy.x, piece.tip.x + TRAIL.x, SPRINGS.trail, dt)
    stepSpring(buddy.y, piece.tip.y + TRAIL.y, SPRINGS.trail, dt)
    stepSpring(buddy.tilt, clamp(buddy.x.v * 0.025, -16, 16), SPRINGS.tilt, dt)
    const { at, listening } = focus(buddy, now)
    gaze(buddy, at, dt)
    stepSpring(buddy.perk, listening ? 1 : 0, SPRINGS.perk, dt)
    const cheering = cheer(buddy, now, dt)
    const blinks = script?.blinks[buddy.cursor] ?? []
    const blinking = blinks.some((b) => now >= b && now < b + BLINK)
    const lid = blinking ? 0.08 : cheering ? CHEER_LID : piece.down ? PRESS_LID : 1
    stepSpring(buddy.lid, lid, SPRINGS.lid, dt)
  }

  const gather = (script: Script, now: number) => {
    plan ??= chart(script.finale.gather)
    plan.forEach((leg, i) => {
      const lead = pieces[i]!
      const twin = pieces[i + 3]!
      if (lead.flight || now < leg.depart) return
      ;[lead.flight, twin.flight] = launch(lead, leg, script.finale.close)
    })
    for (const piece of pieces) if (piece.flight && now >= piece.flight.born) piece.live = true
  }

  const step = (dt: number) => {
    const now = t + dt
    if (script && now >= script.finale.gather) gather(script, now)
    for (const piece of pieces) if (piece.live) stepPiece(piece, now, dt)
    for (const buddy of buddies) stepBuddy(buddy, now, dt)
    t = now
  }

  const reset = () => {
    pieces = freshPieces()
    buddies = freshBuddies(pieces)
    plan = null
    t = 0
  }

  return {
    attach(next: Script, mark: Rect) {
      const frame = hexagonFrame(mark)
      script = next
      slots = hexagonSlots(frame.center, frame.circumradius)
      hub = frame.center
      if (t > next.start) reset()
    },
    pieces: () => pieces,
    hexagon: () => ({ center: hub, radius: slots[0]?.size ?? 0 }),
    tip: (cursor: CursorId) => pieces[CURSORS.indexOf(cursor)]!.tip,
    buddies: () => buddies,
    advance(to: number) {
      if (to < t) reset()
      while (t + TICK <= to) step(TICK)
    },
  }
}
