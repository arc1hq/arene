import { useEffect, useState, type ComponentType, type Dispatch, type SetStateAction } from "react"
import { useRouterState } from "@tanstack/react-router"
import * as stylex from "@stylexjs/stylex"
import { clsx } from "clsx"
import { CommandIcon } from "@phosphor-icons/react/dist/csr/Command"
import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/csr/MagnifyingGlass"
import { Button } from "@ui/base/button"
import { Kbd } from "@ui/base/kbd"
import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { states } from "@ui/theme/states"
import { color, duration, ease, font, leading, radius, space, text } from "@ui/theme/tokens.stylex"
import { visibility } from "@ui/theme/visibility"
import { rememberVisit } from "@/lib/search-recent"
import type { SearchPaletteProps } from "./docs-search-palette"

type Palette = ComponentType<SearchPaletteProps>

let paletteRequest: Promise<Palette> | undefined
function loadPalette() {
  paletteRequest ??= import("./docs-search-palette").then(
    (palette) => {
      palette.loadIndex().catch(() => {})
      return palette.default
    },
    (error: unknown) => {
      paletteRequest = undefined
      throw error
    },
  )
  return paletteRequest
}

function requestPalette(setPalette: Dispatch<SetStateAction<Palette | undefined>>) {
  loadPalette().then(
    (palette) => setPalette(() => palette),
    () => {},
  )
}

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
})

function isApple() {
  return /Mac|iPhone|iPad|iPod/.test(navigator.platform)
}

function isEditable(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false
  return target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)
}

export function useDocsSearch() {
  const [open, setOpen] = useState(false)
  const [Palette, setPalette] = useState<Palette>()
  const [modifier, setModifier] = useState("⌘")
  const pathname = useRouterState({ select: (state) => state.location.pathname })

  useEffect(() => {
    if (!isApple()) setModifier("Ctrl")
  }, [])

  useEffect(() => {
    const preload = () => requestPalette(setPalette)
    if (typeof requestIdleCallback === "undefined") {
      const timer = setTimeout(preload, 2000)
      return () => clearTimeout(timer)
    }
    const handle = requestIdleCallback(preload, { timeout: 4000 })
    return () => cancelIdleCallback(handle)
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
        requestPalette(setPalette)
        setOpen((value) => !value)
      } else if (
        event.key === "/" &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !isEditable(event.target)
      ) {
        event.preventDefault()
        requestPalette(setPalette)
        setOpen(true)
      }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [])

  const preload = () => requestPalette(setPalette)
  const show = () => {
    preload()
    setOpen(true)
  }

  const palette = Palette ? <Palette open={open} onOpenChange={setOpen} /> : null

  return { modifier, preload, show, palette }
}

export function DocsSearch() {
  const { modifier, preload, show, palette } = useDocsSearch()
  const fieldSx = stylex.props(styles.field, states.focusRing, states.fieldSurface)

  return (
    <>
      <button
        type="button"
        aria-keyshortcuts="Meta+K Control+K /"
        onClick={show}
        onPointerEnter={preload}
        onFocus={preload}
        {...fieldSx}
        className={clsx("carbon-icons", fieldSx.className)}
      >
        <MagnifyingGlassIcon aria-hidden />
        <span {...stylex.props(styles.label)}>Search docs…</span>
        <Kbd aria-hidden xstyle={styles.shortcut}>
          {modifier === "⌘" ? <CommandIcon aria-hidden="true" /> : <span>{modifier}</span>}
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
        xstyle={visibility.inlineFlexBelowMd}
      >
        <MagnifyingGlassIcon aria-hidden="true" />
      </Button>
      {palette}
    </>
  )
}
