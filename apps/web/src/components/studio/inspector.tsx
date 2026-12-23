import { useEffect, useRef, useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { ArrowUUpLeftIcon } from "@phosphor-icons/react/dist/csr/ArrowUUpLeft"
import { ArrowUUpRightIcon } from "@phosphor-icons/react/dist/csr/ArrowUUpRight"
import { CaretLeftIcon } from "@phosphor-icons/react/dist/csr/CaretLeft"
import { PencilSimpleIcon } from "@phosphor-icons/react/dist/csr/PencilSimple"
import { Button } from "@ui/base/button"
import { FieldSeparator } from "@ui/base/field"
import { HStack, VStack } from "@ui/base/stack"
import { Text } from "@ui/base/text"
import { states } from "@ui/theme/states"
import { duration, ease, space } from "@ui/theme/tokens.stylex"
import { SegmentRow, SelectRow, SliderRow, SwitchRow } from "@/components/studio/controls"
import { CurveEditor, cubicBezier, curveOf } from "@/components/studio/curve-editor"
import { ArrowGlyph, CurveGlyph, EffectGlyph, ShapeGlyph } from "@/components/studio/glyphs"
import { useUndo } from "@/components/studio/use-undo"
import {
  defaultStudio,
  easings,
  effects,
  type Anchor,
  type EffectOptions,
  type Kind,
  type Studio,
} from "@/lib/theme-effects"

export type Draft = Studio & { custom: boolean }

export const defaultDraft: Draft = { ...defaultStudio, custom: false }

type Update = (update: (draft: Draft) => Draft) => void

const styles = stylex.create({
  inspector: {
    display: "flex",
    flexDirection: "column",
    gap: space.s4,
    padding: space.s4,
  },
  viewport: {
    display: "grid",
    overflow: "hidden",
    marginInline: `calc(-1 * ${space.s4})`,
    marginBlock: `calc(-1 * ${space.s1})`,
  },
  page: {
    gridRow: "1",
    gridColumn: "1",
    minWidth: 0,
    paddingBlock: space.s1,
    paddingInline: space.s4,
    transitionProperty: "translate, opacity",
    transitionDuration: {
      default: duration.slide,
      "@media (prefers-reduced-motion: reduce)": "0s",
    },
    transitionTimingFunction: ease.decelerate,
  },
  left: { translate: "-100% 0", opacity: 0 },
  right: { translate: "100% 0", opacity: 0 },
  back: { marginInlineStart: `calc(-1 * ${space.s1_5})` },
  history: { marginInlineStart: "auto", marginInlineEnd: `calc(-1 * ${space.s1_5})` },
  footer: { marginBlockStart: "auto" },
  reset: { marginInlineEnd: `calc(-1 * ${space.s2_5})` },
})

const percent = (value: number) => (value ? `${Math.round(value * 100)}%` : "Off")
const pixels = (value: number) => (value ? `${value}px` : "Off")

const effectOptions = (Object.keys(effects) as Kind[]).map((kind) => ({
  value: kind,
  label: effects[kind].label,
  glyph: <EffectGlyph kind={kind} />,
}))

const originOptions: { value: Anchor | "pointer"; label: string }[] = [
  { value: "pointer", label: "Where you click" },
  { value: "center", label: "Center" },
  { value: "top", label: "Top" },
  { value: "bottom", label: "Bottom" },
  { value: "left", label: "Left" },
  { value: "right", label: "Right" },
  { value: "top-left", label: "Top left" },
  { value: "top-right", label: "Top right" },
  { value: "bottom-left", label: "Bottom left" },
  { value: "bottom-right", label: "Bottom right" },
]

const directionOptions = (
  [
    [0, "Right"],
    [90, "Down"],
    [180, "Left"],
    [270, "Up"],
    [45, "Down right"],
    [135, "Down left"],
    [225, "Up left"],
    [315, "Up right"],
  ] as const
).map(([angle, label]) => ({
  value: angle as number,
  label,
  glyph: <ArrowGlyph angle={angle} />,
}))

const easingOptions = [
  ...Object.entries(easings).map(([easing, label]) => ({
    value: easing,
    label,
    glyph: <CurveGlyph easing={easing} />,
  })),
  {
    value: "custom",
    label: "Custom",
    glyph: <CurveGlyph easing="cubic-bezier(0.2, 0.9, 0.6, 0.1)" />,
  },
]

export function Inspector({ draft, update }: { draft: Draft; update: Update }) {
  const [page, setPage] = useState<"main" | "curve">("main")
  const curve = page === "curve"
  const backRef = useRef<HTMLButtonElement>(null)
  const editRef = useRef<HTMLButtonElement>(null)
  const moved = useRef(false)
  const { kind, origin, timing } = draft
  const history = useUndo(
    curveOf(timing.easing),
    (next) =>
      update((current) => ({
        ...current,
        timing: { ...current.timing, easing: cubicBezier(next) },
      })),
    curve,
  )

  useEffect(() => {
    if (!moved.current) return
    if (curve) backRef.current?.focus({ preventScroll: true })
    else editRef.current?.focus({ preventScroll: true })
  }, [curve])

  const open = (next: "main" | "curve") => {
    moved.current = true
    setPage(next)
  }

  const setOptions = <K extends Kind>(key: K, patch: Partial<EffectOptions[K]>) =>
    update((current) => ({
      ...current,
      options: { ...current.options, [key]: { ...current.options[key], ...patch } },
    }))

  return (
    <div {...stylex.props(states.trayPanel, styles.inspector)}>
      <div {...stylex.props(styles.viewport)}>
        <div inert={curve} {...stylex.props(styles.page, curve && styles.left)}>
          <VStack gap={4}>
            <VStack gap={2}>
              <SelectRow
                label="Effect"
                value={kind}
                options={effectOptions}
                onChange={(next) => update((current) => ({ ...current, kind: next }))}
              />
              {effects[kind].origin && (
                <SelectRow
                  label={kind === "tiles" ? "Spread from" : "Origin"}
                  value={origin}
                  options={originOptions}
                  onChange={(next) => update((current) => ({ ...current, origin: next }))}
                />
              )}
              <EffectRows draft={draft} setOptions={setOptions} />
            </VStack>

            <FieldSeparator />

            <VStack gap={2}>
              <SliderRow
                label="Duration"
                value={timing.duration}
                display={`${timing.duration}ms`}
                min={200}
                max={2000}
                step={50}
                onChange={(next) =>
                  update((current) => ({
                    ...current,
                    timing: { ...current.timing, duration: next },
                  }))
                }
              />
              <SelectRow
                label="Easing"
                value={draft.custom ? "custom" : timing.easing}
                options={easingOptions}
                onChange={(next) => {
                  if (next !== "custom") history.clear()
                  update((current) => ({
                    ...current,
                    custom: next === "custom",
                    timing: {
                      ...current.timing,
                      easing:
                        next === "custom" ? cubicBezier(curveOf(current.timing.easing)) : next,
                    },
                  }))
                  if (next === "custom") open("curve")
                }}
                action={
                  draft.custom && (
                    <Button
                      ref={editRef}
                      variant="ghost"
                      size="icon"
                      aria-label="Edit curve"
                      onClick={() => open("curve")}
                    >
                      <PencilSimpleIcon aria-hidden />
                    </Button>
                  )
                }
              />
              <SwitchRow
                label="Reverse"
                checked={timing.reverse}
                onChange={(reverse) =>
                  update((current) => ({
                    ...current,
                    timing: { ...current.timing, reverse },
                  }))
                }
              />
            </VStack>
          </VStack>
        </div>

        <div inert={!curve} {...stylex.props(styles.page, !curve && styles.right)}>
          <VStack gap={3}>
            <HStack gap={2} align="center">
              <Button
                ref={backRef}
                variant="ghost"
                size="sm"
                iconPosition="start"
                xstyle={styles.back}
                onClick={() => open("main")}
              >
                <CaretLeftIcon aria-hidden />
                Back
              </Button>
              <Text size="sm" tone="muted">
                Custom easing
              </Text>
              <HStack gap={1} align="center" xstyle={styles.history}>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Undo"
                  title="Undo (⌘Z)"
                  disabled={!history.canUndo}
                  onClick={history.undo}
                >
                  <ArrowUUpLeftIcon aria-hidden />
                </Button>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Redo"
                  title="Redo (⇧⌘Z)"
                  disabled={!history.canRedo}
                  onClick={history.redo}
                >
                  <ArrowUUpRightIcon aria-hidden />
                </Button>
              </HStack>
            </HStack>
            <CurveEditor curve={curveOf(timing.easing)} onChange={history.change} />
          </VStack>
        </div>
      </div>

      <HStack justify="end" xstyle={styles.footer}>
        <Button
          variant="ghost"
          size="sm"
          xstyle={styles.reset}
          onClick={() => {
            history.clear()
            update(() => defaultDraft)
            open("main")
          }}
        >
          Reset
        </Button>
      </HStack>
    </div>
  )
}

function EffectRows({
  draft,
  setOptions,
}: {
  draft: Draft
  setOptions: <K extends Kind>(key: K, patch: Partial<EffectOptions[K]>) => void
}) {
  const { options } = draft
  switch (draft.kind) {
    case "shape":
      return (
        <>
          <SegmentRow
            label="Shape"
            value={options.shape.shape}
            options={(["circle", "square", "diamond", "hexagon", "heart"] as const).map(
              (shape) => ({
                value: shape,
                name: shape[0]?.toUpperCase() + shape.slice(1),
                label: <ShapeGlyph shape={shape} />,
              }),
            )}
            onChange={(shape) => setOptions("shape", { shape })}
          />
          {options.shape.shape === "circle" && (
            <SliderRow
              label="Soft edge"
              value={options.shape.softness}
              display={pixels(options.shape.softness)}
              min={0}
              max={240}
              step={8}
              onChange={(softness) => setOptions("shape", { softness })}
            />
          )}
        </>
      )
    case "clock":
      return (
        <>
          <SliderRow
            label="Blades"
            value={options.clock.blades}
            display={options.clock.blades}
            min={1}
            max={8}
            step={1}
            onChange={(blades) => setOptions("clock", { blades })}
          />
          <SegmentRow
            label="Turn"
            value={options.clock.clockwise ? "cw" : "ccw"}
            options={[
              { value: "cw", label: "Clockwise" },
              { value: "ccw", label: "Counter" },
            ]}
            onChange={(turn) => setOptions("clock", { clockwise: turn === "cw" })}
          />
        </>
      )
    case "wipe":
      return (
        <>
          <SelectRow
            label="Direction"
            value={options.wipe.angle}
            options={directionOptions}
            onChange={(angle) => setOptions("wipe", { angle })}
          />
          <SliderRow
            label="Soft edge"
            value={options.wipe.softness}
            display={pixels(options.wipe.softness)}
            min={0}
            max={480}
            step={16}
            onChange={(softness) => setOptions("wipe", { softness })}
          />
        </>
      )
    case "blinds":
      return (
        <>
          <SegmentRow
            label="Slats"
            value={options.blinds.vertical ? "vertical" : "horizontal"}
            options={[
              { value: "vertical", label: "Vertical" },
              { value: "horizontal", label: "Horizontal" },
            ]}
            onChange={(next) => setOptions("blinds", { vertical: next === "vertical" })}
          />
          <SliderRow
            label="Count"
            value={options.blinds.slats}
            display={options.blinds.slats}
            min={2}
            max={24}
            step={1}
            onChange={(slats) => setOptions("blinds", { slats })}
          />
          <SliderRow
            label="Stagger"
            value={options.blinds.stagger}
            display={percent(options.blinds.stagger)}
            min={0}
            max={0.8}
            step={0.05}
            onChange={(stagger) => setOptions("blinds", { stagger })}
          />
        </>
      )
    case "tiles":
      return (
        <>
          <SegmentRow
            label="Tiles"
            value={options.tiles.round ? "round" : "square"}
            options={[
              { value: "square", label: "Square" },
              { value: "round", label: "Round" },
            ]}
            onChange={(next) => setOptions("tiles", { round: next === "round" })}
          />
          <SliderRow
            label="Size"
            value={options.tiles.tile}
            display={`${options.tiles.tile}px`}
            min={48}
            max={240}
            step={8}
            onChange={(tile) => setOptions("tiles", { tile })}
          />
          <SliderRow
            label="Stagger"
            value={options.tiles.stagger}
            display={percent(options.tiles.stagger)}
            min={0}
            max={0.8}
            step={0.05}
            onChange={(stagger) => setOptions("tiles", { stagger })}
          />
        </>
      )
    case "curtain":
      return (
        <>
          <SegmentRow
            label="Motion"
            value={options.curtain.close ? "close" : "open"}
            options={[
              { value: "open", label: "Open" },
              { value: "close", label: "Close" },
            ]}
            onChange={(next) => setOptions("curtain", { close: next === "close" })}
          />
          <SegmentRow
            label="Seam"
            value={options.curtain.vertical ? "vertical" : "horizontal"}
            options={[
              { value: "vertical", label: "Vertical" },
              { value: "horizontal", label: "Horizontal" },
            ]}
            onChange={(next) => setOptions("curtain", { vertical: next === "vertical" })}
          />
        </>
      )
    case "slide":
      return (
        <>
          <SelectRow
            label="Direction"
            value={options.slide.angle}
            options={directionOptions}
            onChange={(angle) => setOptions("slide", { angle })}
          />
          <SegmentRow
            label="Motion"
            value={options.slide.mode}
            options={[
              { value: "cover", label: "Cover" },
              { value: "push", label: "Push" },
              { value: "reveal", label: "Reveal" },
            ]}
            onChange={(mode) => setOptions("slide", { mode })}
          />
        </>
      )
  }
}
