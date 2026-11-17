import { useLayoutEffect, useMemo, useRef, useState } from "react"
import { flushSync } from "react-dom"
import * as stylex from "@stylexjs/stylex"
import { ArrowCounterClockwiseIcon } from "@phosphor-icons/react/dist/csr/ArrowCounterClockwise"
import { Button } from "@ui/base/button"
import { color, space } from "@ui/theme/tokens.stylex"
import { visibility } from "@ui/theme/visibility"
import { HEAD_PATH } from "@/components/carbon-face"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  attr,
  BURSTS,
  CURSORS,
  HALO,
  PIECE_OWNERS,
  SECTION_OWNERS,
  SECTIONS,
  STEPS,
  type StepId,
} from "./contract"
import { adopt } from "./director"
import { markSeen, seen, staticMode, stillScript, unstill } from "./dom"
import { piecePath, seedPath, SHARP_SHAPE } from "./geometry"
import { ChatBubble, SelectionFrame } from "./overlay"
import { AssemblyPage, type Face } from "./page"

const SHARP_PATH = piecePath(SHARP_SHAPE)
const SEED_PATH = seedPath()
const EYE_WHITE = "oklch(1 0 0)"
const BUDDY_RING = 3.5
const NONE: ReadonlySet<StepId> = new Set()
const ALL: ReadonlySet<StepId> = new Set(STEPS.map((step) => step.id))

const styles = stylex.create({
  stage: {
    position: "relative",
    height: "100svh",
    overflow: "hidden",
    backgroundColor: color.background,
  },
  board: {
    position: "absolute",
    inset: 0,
  },
  origin: {
    position: "absolute",
    top: "50%",
    left: "50%",
    width: 1,
    height: 1,
    overflow: "visible",
    pointerEvents: "none",
  },
  layer: {
    position: "absolute",
    inset: 0,
    pointerEvents: "none",
  },
  svg: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    overflow: "visible",
    pointerEvents: "none",
  },
  seed: { fill: color.foreground },
  eye: { fill: EYE_WHITE },
  controls: {
    position: "absolute",
    insetBlockEnd: space.s4,
    insetInlineEnd: space.s4,
    display: "flex",
    alignItems: "center",
    columnGap: space.s1,
  },
})

export function AssemblyStage() {
  const boardRef = useRef<HTMLDivElement>(null)
  const skipRef = useRef<(() => void) | null>(null)
  const [still, setStill] = useState(false)
  const [face, setFace] = useState<Face>("pending")
  const [control, setControl] = useState<"none" | "skip" | "replay">("none")
  const [run, setRun] = useState(0)
  const [applied, setApplied] = useState<ReadonlySet<StepId>>(ALL)
  const page = useMemo(
    () => <AssemblyPage key={run} still={still} applied={applied} face={face} />,
    [still, applied, face, run],
  )

  useLayoutEffect(() => {
    const board = boardRef.current
    if (!board) return
    const resting = staticMode()
    if (resting || (run === 0 && seen())) {
      setStill(true)
      setApplied(ALL)
      setControl(resting ? "none" : "replay")
      setFace("still")
      return
    }
    setFace(null)
    setApplied(NONE)
    const director = adopt(board)
    director.bind({
      apply: (ids) => flushSync(() => setApplied(new Set(ids))),
      face: (on) => flushSync(() => setFace(on ? "landed" : null)),
      done: (on) => {
        if (on) markSeen()
        flushSync(() => setControl(on ? "replay" : "skip"))
      },
    })
    setControl("skip")
    skipRef.current = director.skip
    return () => {
      skipRef.current = null
      director.stop()
    }
  }, [run])

  useLayoutEffect(() => {
    if (!still) return
    void boardRef.current?.offsetHeight
    unstill()
  }, [still])

  const replay = () => {
    setStill(false)
    setControl("none")
    setApplied(NONE)
    setFace(null)
    setRun((n) => n + 1)
  }

  return (
    <main data-slot="assembly-stage" {...stylex.props(styles.stage)}>
      <script dangerouslySetInnerHTML={{ __html: stillScript }} />
      <div ref={boardRef} {...attr("board")} {...stylex.props(styles.board)}>
        {page}
        {!still && (
          <svg aria-hidden {...stylex.props(styles.origin)}>
            <path {...attr("seed")} d={SEED_PATH} {...stylex.props(styles.seed)} />
          </svg>
        )}
        <div {...attr("world")} {...stylex.props(styles.layer)}>
          {!still && (
            <div {...stylex.props(styles.layer)} aria-hidden>
              {SECTIONS.map((id) => (
                <SelectionFrame key={id} id={id} label={id} cursor={SECTION_OWNERS[id]} />
              ))}
              {STEPS.map((step) => (
                <SelectionFrame
                  key={step.id}
                  id={step.id}
                  label={step.target}
                  cursor={step.cursor}
                />
              ))}
            </div>
          )}
          {!still && (
            <svg aria-hidden {...stylex.props(styles.svg)}>
              {Object.entries(BURSTS).flatMap(([id, count]) =>
                Array.from({ length: count }, (_, i) => (
                  <circle
                    key={`${id}-${i}`}
                    {...attr("spark", id)}
                    opacity={0}
                    {...stylex.props(styles.seed)}
                  />
                )),
              )}
              {PIECE_OWNERS.map((owner, i) => (
                <path
                  key={i}
                  {...attr("piece", owner)}
                  d={SHARP_PATH}
                  opacity={0}
                  paintOrder="stroke"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
              {CURSORS.map((id) => (
                <g key={id} {...attr("buddy", id)} opacity={0}>
                  <path
                    d={HEAD_PATH}
                    paintOrder="stroke"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                    strokeWidth={BUDDY_RING}
                    stroke={HALO}
                  />
                  <path {...stylex.props(styles.eye)} />
                  <path {...stylex.props(styles.eye)} />
                </g>
              ))}
            </svg>
          )}
          {!still && (
            <div {...stylex.props(styles.layer)} aria-hidden>
              {CURSORS.map((id) => (
                <ChatBubble key={id} cursor={id} />
              ))}
            </div>
          )}
        </div>
      </div>
      <div {...stylex.props(styles.controls)}>
        {control === "skip" && (
          <Button
            variant="ghost"
            size="sm"
            xstyle={visibility.inlineFlexFromMd}
            onClick={() => skipRef.current?.()}
          >
            skip
          </Button>
        )}
        {control === "replay" && (
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Replay"
            title="Replay"
            onClick={replay}
          >
            <ArrowCounterClockwiseIcon aria-hidden />
          </Button>
        )}
        <ThemeToggle />
      </div>
    </main>
  )
}
