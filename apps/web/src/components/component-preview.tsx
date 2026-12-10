import { useEffect, useRef, useState, type ComponentType, type ReactNode } from "react"
import * as stylex from "@stylexjs/stylex"
import { clsx } from "clsx"
import type { StyleXStyles } from "@stylexjs/stylex"
import { Button } from "@ui/base/button"
import { CodeBlockFrameContext } from "@ui/base/code-block"
import { HStack } from "@ui/base/stack"
import { color, radius, shadow, space } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  card: {
    marginBlock: space.s6,
    overflow: "hidden",
    borderRadius: radius.xl,
    padding: space.s1,
    backgroundColor: color.tray,
  },
  stage: {
    display: "flex",
    minHeight: "18rem",
    flexWrap: "wrap",
    padding: space.s8,
    borderRadius: radius.lg,
    backgroundColor: color.card,
    "--arene-avatar-cutout": color.card,
    boxShadow: shadow.raised,
  },
  tall: {
    minHeight: "28rem",
  },
  block: {
    height: "28rem",
    flexWrap: "nowrap",
    alignItems: "stretch",
    padding: 0,
    overflow: "hidden",
    contain: "layout",
  },
  code: { position: "relative" },
  clipCollapsed: { maxHeight: "8rem", overflow: "hidden" },
  clipExpanded: { maxHeight: "25rem", overflowY: "auto" },
  fade: {
    position: "absolute",
    insetInline: 0,
    bottom: 0,
    display: "flex",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
    backgroundImage: `linear-gradient(to top, ${color.tray}, ${color.tray} 30%, transparent)`,
  },
})

const alignments = stylex.create({
  center: { alignItems: "center", justifyContent: "center" },
  start: { alignItems: "center", justifyContent: "flex-start" },
  end: { alignItems: "center", justifyContent: "flex-end" },
})

const COLLAPSED_HEIGHT = 128
const WORTH_FOLDING = 48

export function ComponentPreview({
  component: Component,
  align = "center",
  block = false,
  tall = false,
  collapsed = true,
  hideCode = false,
  style,
  stageStyle,
  children,
}: {
  name: string
  component?: ComponentType
  align?: keyof typeof alignments
  block?: boolean
  tall?: boolean
  collapsed?: boolean
  hideCode?: boolean
  style?: StyleXStyles
  stageStyle?: StyleXStyles
  children?: ReactNode
}) {
  const codeRef = useRef<HTMLDivElement>(null)
  const [expanded, setExpanded] = useState(false)
  const [foldable, setFoldable] = useState(collapsed)

  useEffect(() => {
    const clip = codeRef.current
    const content = clip?.firstElementChild
    if (!collapsed || !clip || !content) return

    const check = () => setFoldable(clip.scrollHeight > COLLAPSED_HEIGHT + WORTH_FOLDING)
    const observer = new ResizeObserver(check)
    observer.observe(content)
    check()

    return () => observer.disconnect()
  }, [collapsed])

  if (!Component) return null

  const showCode = !hideCode && Boolean(children)
  const cardSx = stylex.props(styles.card, style)
  const clipSx = stylex.props(foldable && (expanded ? styles.clipExpanded : styles.clipCollapsed))

  return (
    <div {...cardSx} className={clsx("not-typeset", cardSx.className)}>
      <div
        {...stylex.props(
          styles.stage,
          alignments[align],
          tall && styles.tall,
          block && styles.block,
          stageStyle,
        )}
        data-align={align}
      >
        <Component />
      </div>

      {showCode && (
        <div {...stylex.props(styles.code)}>
          <CodeBlockFrameContext value="flush">
            <div
              ref={codeRef}
              role={foldable && expanded ? "region" : undefined}
              aria-label={foldable && expanded ? "Code" : undefined}
              tabIndex={foldable && expanded ? 0 : undefined}
              {...clipSx}
              className={clsx(expanded && "no-scrollbar", clipSx.className)}
            >
              {children}
            </div>
          </CodeBlockFrameContext>

          {foldable &&
            (expanded ? (
              <HStack justify="center" paddingBlock={2}>
                <Button variant="outline" size="sm" onClick={() => setExpanded(false)}>
                  Collapse
                </Button>
              </HStack>
            ) : (
              <div {...stylex.props(styles.fade)}>
                <Button variant="outline" size="sm" onClick={() => setExpanded(true)}>
                  View code
                </Button>
              </div>
            ))}
        </div>
      )}
    </div>
  )
}
