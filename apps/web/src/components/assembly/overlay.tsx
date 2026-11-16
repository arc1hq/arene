import type { CSSProperties } from "react"
import * as stylex from "@stylexjs/stylex"
import { color, leading, radius, space, text } from "@ui/theme/tokens.stylex"
import { attr, CURSOR_COLOR, CURSOR_INK, type CursorId } from "./contract"

const COLOR_VAR = "--assembly-color"
const INK_VAR = "--assembly-ink"
const cursorColor = `var(${COLOR_VAR})`
const onCursor = `var(${INK_VAR})`
const HANDLE = "7px"
const HANDLE_OFFSET = "-3px"

const styles = stylex.create({
  layer: {
    position: "absolute",
    left: 0,
    top: 0,
    pointerEvents: "none",
    willChange: "transform",
    opacity: 0,
  },
  frame: {
    boxShadow: `inset 0 0 0 1px ${cursorColor}`,
    backgroundColor: `color-mix(in oklab, ${cursorColor} 4%, transparent)`,
  },
  handle: {
    position: "absolute",
    width: HANDLE,
    height: HANDLE,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: cursorColor,
    backgroundColor: color.background,
  },
  topLeft: { left: HANDLE_OFFSET, top: HANDLE_OFFSET },
  topRight: { right: HANDLE_OFFSET, top: HANDLE_OFFSET },
  bottomLeft: { left: HANDLE_OFFSET, bottom: HANDLE_OFFSET },
  bottomRight: { right: HANDLE_OFFSET, bottom: HANDLE_OFFSET },
  label: {
    position: "absolute",
    left: 0,
    bottom: "100%",
    paddingBlockEnd: space.s1,
    color: cursorColor,
    fontSize: text.xs,
    lineHeight: leading.xs,
    fontWeight: 500,
    whiteSpace: "nowrap",
  },
  size: {
    position: "absolute",
    left: "50%",
    top: `calc(100% + ${space.s2})`,
    transform: "translateX(-50%)",
    whiteSpace: "nowrap",
    fontVariantNumeric: "tabular-nums",
  },
  fill: {
    paddingInline: space.s1_5,
    borderRadius: radius.sm,
    backgroundColor: cursorColor,
    color: onCursor,
    fontSize: text.xs,
    lineHeight: leading.xs,
    fontWeight: 500,
  },
  bubble: {
    width: "max-content",
    maxWidth: "220px",
    paddingInline: space.s3,
    paddingBlock: space.s2,
    borderRadius: radius.xl,
    borderStartStartRadius: radius.xs,
    overflowWrap: "break-word",
  },
})

const tint = (cursor: CursorId) =>
  ({ [COLOR_VAR]: CURSOR_COLOR[cursor], [INK_VAR]: CURSOR_INK[cursor] }) as CSSProperties

export function SelectionFrame({
  id,
  label,
  cursor,
}: {
  id: string
  label: string
  cursor: CursorId
}) {
  return (
    <div
      {...attr("frame", id)}
      aria-hidden
      {...stylex.props(styles.layer, styles.frame)}
      style={tint(cursor)}
    >
      <span {...stylex.props(styles.label)}>{label}</span>
      <span {...stylex.props(styles.handle, styles.topLeft)} />
      <span {...stylex.props(styles.handle, styles.topRight)} />
      <span {...stylex.props(styles.handle, styles.bottomLeft)} />
      <span {...stylex.props(styles.handle, styles.bottomRight)} />
      <span {...attr("frameSize")} {...stylex.props(styles.size, styles.fill)} />
    </div>
  )
}

export function ChatBubble({ cursor }: { cursor: CursorId }) {
  return (
    <div
      {...attr("bubble", cursor)}
      aria-hidden
      {...stylex.props(styles.layer, styles.fill, styles.bubble)}
      style={tint(cursor)}
    >
      <span {...attr("bubbleText")} />
    </div>
  )
}
