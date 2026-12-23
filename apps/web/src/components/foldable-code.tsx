import { useEffect, useRef, useState, type ReactNode } from "react"
import * as stylex from "@stylexjs/stylex"
import { clsx } from "clsx"
import { Button } from "@ui/base/button"
import { CodeBlockFrameContext } from "@ui/base/code-block"
import { HStack } from "@ui/base/stack"
import { states } from "@ui/theme/states"
import { color } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  code: { position: "relative", overflow: "clip" },
  clipCollapsed: { maxHeight: "8rem", overflow: "hidden" },
  clipExpanded: {
    maxHeight: "25rem",
    overflowY: "auto",
    outlineStyle: "none",
    "--scroll-fade-t-size": "0px",
  },
  fade: {
    position: "absolute",
    insetInline: 0,
    bottom: 0,
    display: "flex",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
    backgroundImage: `linear-gradient(to top, ${color.surfaceContainer}, ${color.surfaceContainer} 30%, transparent)`,
  },
})

const COLLAPSED_HEIGHT = 128
const WORTH_FOLDING = 48

export function FoldableCode({
  collapsed = true,
  startsFolded = collapsed,
  children,
}: {
  collapsed?: boolean
  startsFolded?: boolean
  children: ReactNode
}) {
  const clipRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [expanded, setExpanded] = useState(false)
  const [focused, setFocused] = useState(false)
  const [foldable, setFoldable] = useState(startsFolded)

  useEffect(() => {
    const content = contentRef.current
    if (!collapsed || !content) return

    const check = () => setFoldable(content.offsetHeight > COLLAPSED_HEIGHT + WORTH_FOLDING)
    const observer = new ResizeObserver(check)
    observer.observe(content)
    check()

    return () => observer.disconnect()
  }, [collapsed])

  const scrolls = foldable && expanded
  const clipSx = stylex.props(foldable && (expanded ? styles.clipExpanded : styles.clipCollapsed))

  return (
    <div {...stylex.props(states.trayPanel, styles.code, focused && states.fieldFocusedInset)}>
      <CodeBlockFrameContext value="flush">
        <div
          ref={clipRef}
          role={scrolls ? "region" : undefined}
          aria-label={scrolls ? "Code" : undefined}
          tabIndex={scrolls ? 0 : undefined}
          onFocus={(event) => {
            if (event.target === clipRef.current) setFocused(event.target.matches(":focus-visible"))
          }}
          onBlur={() => setFocused(false)}
          {...clipSx}
          className={clsx(scrolls && "no-scrollbar scroll-fade-y", clipSx.className)}
        >
          <div ref={contentRef}>{children}</div>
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
  )
}
