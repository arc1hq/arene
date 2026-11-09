import { lazy, Suspense, useEffect, useState } from "react"
import { useRouterState } from "@tanstack/react-router"
import * as stylex from "@stylexjs/stylex"
import { clsx } from "clsx"
import { Command, Search } from "lucide-react"
import { Button } from "@ui/base/button"
import { Kbd } from "@ui/base/kbd"
import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { states } from "@ui/theme/states"
import { color, duration, ease, font, leading, radius, space, text } from "@ui/theme/tokens.stylex"
import { rememberVisit } from "@/lib/search-recent"

const loadPalette = () => import("./docs-search-palette")
const SearchPalette = lazy(loadPalette)

const styles = stylex.create({
  field: {
    display: { default: "none", [breakpoints.md]: "inline-flex" },
    alignItems: "center",
    gap: space.s1_5,
    width: "15rem",
    height: space.s7,
    flexShrink: 0,
    borderRadius: radius.md,
    borderWidth: 1,
    borderStyle: "solid",
    paddingInlineStart: space.s2,
    paddingInlineEnd: `calc((${space.s7} - ${space.s5}) / 2 - 1px)`,
    marginInlineEnd: space.s1_5,
    fontSize: text.sm,
    lineHeight: leading.sm,
    color: color.mutedForeground,
    cursor: "pointer",
    transitionProperty: "color, background-color, border-color, box-shadow",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
    "--carbon-icon-size": space.s3_5,
  },
  label: { flexGrow: 1, textAlign: "start" },
  shortcut: {
    paddingInline: space.s1_5,
    borderColor: color.transparent,
    fontFamily: font.sans,
  },

  compact: { display: { default: "inline-flex", [breakpoints.md]: "none" } },
})

function isApple() {
  return /Mac|iPhone|iPad|iPod/.test(navigator.platform)
}

function isEditable(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false
  return target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)
}

export function DocsSearch() {
  const [open, setOpen] = useState(false)
  const [requested, setRequested] = useState(false)
  const [modifier, setModifier] = useState("⌘")
  const pathname = useRouterState({ select: (state) => state.location.pathname })

  useEffect(() => {
    if (!isApple()) setModifier("Ctrl")
  }, [])

  useEffect(() => {
    rememberVisit(pathname)
  }, [pathname])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.isComposing) return
      const chord = (event.metaKey || event.ctrlKey) && !event.altKey && !event.shiftKey
      if (chord && event.key.toLowerCase() === "k") {
        event.preventDefault()
        setRequested(true)
        setOpen((value) => !value)
      } else if (
        event.key === "/" &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !isEditable(event.target)
      ) {
        event.preventDefault()
        setRequested(true)
        setOpen(true)
      }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [])

  const show = () => {
    setRequested(true)
    setOpen(true)
  }
  const preload = () => void loadPalette()

  const fieldSx = stylex.props(styles.field, states.focusRing, states.fieldSurface)

  return (
    <>
      <button
        type="button"
        aria-label="Search docs"
        aria-keyshortcuts="Meta+K Control+K /"
        onClick={show}
        onPointerEnter={preload}
        onFocus={preload}
        {...fieldSx}
        className={clsx("carbon-icons", fieldSx.className)}
      >
        <Search aria-hidden />
        <span {...stylex.props(styles.label)}>Search docs…</span>
        <Kbd aria-hidden xstyle={styles.shortcut}>
          {modifier === "⌘" ? <Command /> : <span>{modifier}</span>}
          <span>K</span>
        </Kbd>
      </button>
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label="Search docs"
        onClick={show}
        onPointerEnter={preload}
        onFocus={preload}
        xstyle={styles.compact}
      >
        <Search />
      </Button>
      {requested && (
        <Suspense fallback={null}>
          <SearchPalette open={open} onOpenChange={setOpen} />
        </Suspense>
      )}
    </>
  )
}
