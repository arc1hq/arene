/* oxlint-disable jsx-a11y/prefer-tag-over-role */
"use client"

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react"
import * as stylex from "@stylexjs/stylex"
import { MiddleTruncate } from "@ui/base/middle-truncate"
import { Text } from "@ui/base/text"
import { color, duration, ease, font, radius, space } from "@ui/theme/tokens.stylex"

const MIN_PERCENT = 40
const KEY_STEP = 5

const styles = stylex.create({
  root: {
    width: "100%",
  },
  frame: {
    position: "relative",
    minWidth: "min(100%, 18rem)",
    maxWidth: "100%",
  },
  card: {
    margin: 0,
    padding: 0,
    listStyleType: "none",
    borderRadius: radius.lg,
    borderWidth: 1,
    borderStyle: "solid",
  },
  row: {
    display: "flex",
    alignItems: "center",
    gap: space.s4,
    paddingBlock: space.s3,
    paddingInline: space.s4,
    borderBlockStartWidth: { default: 1, ":first-child": 0 },
    borderBlockStartStyle: "solid",
    borderBlockStartColor: `color-mix(in oklab, ${color.border} 60%, transparent)`,
  },
  label: {
    flexShrink: 0,
    width: space.s24,
  },
  value: {
    flexGrow: 1,
    minWidth: 0,
  },
  mono: {
    fontFamily: font.mono,
  },
  handle: {
    position: "absolute",
    top: "50%",
    insetInlineStart: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: space.s3,
    height: space.s10,
    marginInlineStart: space.s2,
    borderRadius: radius.full,
    color: {
      default: color.border,
      ":hover": `color-mix(in oklab, ${color.foreground} 40%, transparent)`,
    },
    cursor: "ew-resize",
    touchAction: "none",
    userSelect: "none",
    transform: "translateY(-50%)",
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    outlineColor: color.ring,
    transitionProperty: "color",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
  },
  handleActive: {
    color: `color-mix(in oklab, ${color.foreground} 60%, transparent)`,
  },
  grip: {
    width: space.s1_5,
    height: space.s8,
    borderRadius: radius.full,
    backgroundColor: "currentColor",
  },
  resizing: {
    userSelect: "none",
  },
})

const rows = [
  { label: "File", value: "packages/ui/src/base/navigation-menu.tsx", mono: true },
  { label: "Branch", value: "feat/middle-truncate-without-a-measuring-script" },
  { label: "Commit", value: "6c37f5ec0c866624c17f543c65805bce4a8b67dc", mono: true },
  { label: "Registry", value: "https://www.arene.style/r/middle-truncate.json" },
  { label: "Preset", value: "@arene/typescript-config/react-library.json", mono: true },
  { label: "Docs", value: "www.arene.style/docs/components/middle-truncate" },
  { label: "Stylesheet", value: "node_modules/@arene/ui/interop.css", mono: true },
  { label: "Fits", value: "button.tsx", mono: true },
]

const clamp = (percent: number) => Math.min(100, Math.max(MIN_PERCENT, percent))

export default function MiddleTruncateDemo() {
  const rootRef = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; percent: number; width: number } | null>(null)
  const [percent, setPercent] = useState(100)
  const [resizing, setResizing] = useState(false)

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const width = rootRef.current?.getBoundingClientRect().width
    if (!width) return
    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = { x: event.clientX, percent, width }
    setResizing(true)
  }

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const start = drag.current
    if (!start) return
    setPercent(clamp(start.percent + ((event.clientX - start.x) / start.width) * 100))
  }

  const onPointerUp = () => {
    drag.current = null
    setResizing(false)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const next = {
      ArrowLeft: percent - KEY_STEP,
      ArrowRight: percent + KEY_STEP,
      Home: MIN_PERCENT,
      End: 100,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    setPercent(clamp(next))
  }

  return (
    <div ref={rootRef} {...stylex.props(styles.root, resizing && styles.resizing)}>
      <div {...stylex.props(styles.frame)} style={{ width: `${percent}%` }}>
        <ul {...stylex.props(styles.card)}>
          {rows.map((row) => (
            <li key={row.label} {...stylex.props(styles.row)}>
              <Text size="xs" tone="muted" xstyle={styles.label}>
                {row.label}
              </Text>
              <Text size="sm" xstyle={[styles.value, row.mono && styles.mono]}>
                <MiddleTruncate>{row.value}</MiddleTruncate>
              </Text>
            </li>
          ))}
        </ul>
        <div
          role="separator"
          aria-orientation="vertical"
          aria-label="Resize the example"
          aria-valuemin={MIN_PERCENT}
          aria-valuemax={100}
          aria-valuenow={Math.round(percent)}
          tabIndex={0}
          {...stylex.props(styles.handle, resizing && styles.handleActive)}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onKeyDown={onKeyDown}
        >
          <div {...stylex.props(styles.grip)} />
        </div>
      </div>
    </div>
  )
}
