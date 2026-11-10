import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react"
import {
  AnchorProvider,
  TOCItem,
  useTOC,
  useTOCListener,
  type TOCItemInfo,
  type TOCItemType,
} from "fumadocs-core/toc"
import * as stylex from "@stylexjs/stylex"
import { clsx } from "clsx"
import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { color, duration, ease, leading, space, text } from "@ui/theme/tokens.stylex"
import { shell } from "@/styles/tokens.stylex"

const BASE = 8

function itemOffset(depth: number) {
  if (depth <= 2) return 12 + BASE
  if (depth === 3) return 24 + BASE
  return 36 + BASE
}

function lineOffset(depth: number) {
  if (depth <= 2) return BASE
  if (depth === 3) return 12 + BASE
  return 24 + BASE
}

const styles = stylex.create({
  nav: {
    width: "13rem",
    height: "100%",
    flexShrink: 0,
    display: { default: "none", [breakpoints.xl]: "block" },
  },
  sticky: {
    position: "sticky",
    top: `calc(${shell.headerHeight} + ${space.s10})`,
    maxHeight: `calc(100svh - ${shell.headerHeight} - 2 * ${space.s10})`,
    overflowY: "auto",
  },
  heading: {
    color: color.mutedForeground,
    marginBlockEnd: space.s3,
    fontSize: text.xs,
    lineHeight: leading.xs,
    fontWeight: 500,
  },
  rail: { position: "relative", display: "flex", flexDirection: "column" },
  track: { pointerEvents: "none", position: "absolute", top: 0, insetInlineStart: 0 },
  trackSvg: {
    position: "absolute",
    clipPath:
      "polygon(0 var(--track-top), 100% var(--track-top), 100% var(--track-bottom), 0 var(--track-bottom))",
    transitionProperty: "clip-path",
    transitionDuration: {
      default: duration.move,
      "@media (prefers-reduced-motion: reduce)": "0s",
    },
  },
  trackPath: { stroke: color.primary },
  guide: { stroke: `color-mix(in oklab, ${color.foreground} 10%, transparent)` },
  item: {
    position: "relative",
    paddingBlock: space.s1_5,
    fontSize: text.xs,
    lineHeight: leading.xs,
    overflowWrap: "anywhere",
    color: { default: color.mutedForeground, ":hover": color.foreground },
    transitionProperty: "color, background-color, border-color",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
  },
  itemFirst: { paddingBlockStart: 0 },
  itemLast: { paddingBlockEnd: 0 },
  guideSvg: {
    position: "absolute",
    insetInlineStart: 0,
    top: `calc(-1 * ${space.s1_5})`,
    bottom: 0,
    zIndex: -1,
    height: `calc(100% + ${space.s1_5})`,
  },
  guideSvgShort: { bottom: space.s1_5, height: "100%" },
})

type Track = {
  width: number
  height: number
  path: string
  positions: [top: number, bottom: number][]
}

export function DocsToc({ items }: { items: TOCItemType[] }) {
  if (items.length === 0) return null

  const stickySx = stylex.props(styles.sticky)

  return (
    <nav {...stylex.props(styles.nav)}>
      <div {...stickySx} className={clsx("no-scrollbar", stickySx.className)}>
        <p {...stylex.props(styles.heading)}>On this page</p>
        <AnchorProvider toc={items}>
          <TocRail items={items} />
        </AnchorProvider>
      </div>
    </nav>
  )
}

function TocRail({ items }: { items: TOCItemType[] }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [track, setTrack] = useState<Track | null>(null)

  const measure = useCallback(() => {
    const container = containerRef.current
    if (!container || container.clientHeight === 0) return

    let width = 0
    let height = 0
    let path = ""
    let previous: [top: number, bottom: number, x: number] | null = null
    const positions: Track["positions"] = []

    for (const item of items) {
      const link = container.querySelector<HTMLElement>(`a[href="${item.url}"]`)
      if (!link) continue

      const linkStyles = getComputedStyle(link)
      const x = lineOffset(item.depth) + 0.5
      const top = link.offsetTop + parseFloat(linkStyles.paddingTop)
      const bottom = link.offsetTop + link.clientHeight - parseFloat(linkStyles.paddingBottom)

      width = Math.max(width, x + 8)
      height = Math.max(height, bottom)

      path += previous
        ? ` L ${previous[2]} ${previous[1]} ${x} ${top} L${x} ${bottom}`
        : ` M${x} ${top} L${x} ${bottom}`

      previous = [top, bottom, x]
      positions.push([top, bottom])
    }

    setTrack({ width, height, path, positions })
  }, [items])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const observer = new ResizeObserver(measure)
    observer.observe(container)
    measure()
    return () => observer.disconnect()
  }, [measure])

  return (
    <div ref={containerRef} {...stylex.props(styles.rail)}>
      {track && <ActiveTrack track={track} />}
      {items.map((item, index) => (
        <TocLink key={item.url} items={items} item={item} index={index} />
      ))}
    </div>
  )
}

function ActiveTrack({ track }: { track: Track }) {
  const ref = useRef<HTMLDivElement>(null)
  const toc = useTOC()

  const clip = (infos: TOCItemInfo[]) => {
    let first = -1
    let last = -1
    infos.forEach((info, index) => {
      if (!info.active) return
      if (first === -1) first = index
      last = index
    })
    if (first === -1) return null

    return { top: track.positions[first]?.[0] ?? 0, bottom: track.positions[last]?.[1] ?? 0 }
  }

  useTOCListener((infos) => {
    const range = clip(infos)
    ref.current?.style.setProperty("--track-top", `${range?.top ?? 0}px`)
    ref.current?.style.setProperty("--track-bottom", `${range?.bottom ?? 0}px`)
  })

  const initial = clip(toc.get())
  const trackStyle: CSSProperties & { "--track-top": string; "--track-bottom": string } = {
    width: track.width,
    height: track.height,
    "--track-top": `${initial?.top ?? 0}px`,
    "--track-bottom": `${initial?.bottom ?? 0}px`,
  }

  return (
    <div ref={ref} aria-hidden {...stylex.props(styles.track)} style={trackStyle}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={`0 0 ${track.width} ${track.height}`}
        width={track.width}
        height={track.height}
        {...stylex.props(styles.trackSvg)}
      >
        <path d={track.path} {...stylex.props(styles.trackPath)} strokeWidth="1" fill="none" />
      </svg>
    </div>
  )
}

type TocLinkProps = {
  items: TOCItemType[]
  item: TOCItemType
  index: number
}

function TocLink({ items, item, index }: TocLinkProps) {
  const isFirst = index === 0
  const isLast = index === items.length - 1

  const line = lineOffset(item.depth)
  const previous = items[index - 1]
  const next = items[index + 1]
  const above = previous ? lineOffset(previous.depth) : line
  const below = next ? lineOffset(next.depth) : line

  const sx = stylex.props(styles.item, isFirst && styles.itemFirst, isLast && styles.itemLast)
  const guideSx = stylex.props(styles.guideSvg, line !== below && styles.guideSvgShort)

  return (
    <TOCItem
      href={item.url}
      data-slot="toc-item"
      {...sx}
      style={{ paddingInlineStart: itemOffset(item.depth) }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
        {...guideSx}
        style={{ width: Math.max(above, line) + 9 }}
      >
        {above !== line && (
          <path
            d={`M ${above + 0.5} 0 L ${above + 0.5} 0 ${line + 0.5} 12`}
            {...stylex.props(styles.guide)}
            strokeWidth="1"
            fill="none"
          />
        )}
        <line
          x1={line + 0.5}
          y1={above === line ? 6 : 12}
          x2={line + 0.5}
          y2="100%"
          {...stylex.props(styles.guide)}
          strokeWidth="1"
        />
      </svg>
      {item.title}
    </TOCItem>
  )
}
