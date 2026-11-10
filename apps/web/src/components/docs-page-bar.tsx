import { useEffect, useRef, useState, type RefObject } from "react"
import { AnchorProvider, useActiveAnchor, type TOCItemType } from "fumadocs-core/toc"
import * as stylex from "@stylexjs/stylex"
import { CaretDownIcon } from "@phosphor-icons/react/dist/csr/CaretDown"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@ui/base/breadcrumb"
import { Button } from "@ui/base/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLinkItem,
  DropdownMenuTrigger,
} from "@ui/base/dropdown-menu"
import { useSidebar } from "@ui/base/sidebar"
import { color, duration, ease, layer, radius, space } from "@ui/theme/tokens.stylex"
import { states } from "@ui/theme/states"
import { setHeaderHidden, useHeaderHidden } from "@/lib/header-hidden"
import { shell, shellQuery } from "@/styles/tokens.stylex"

const styles = stylex.create({
  anchor: {
    position: "sticky",
    top: `calc(${shell.headerHeight} + ${space.s2})`,
    zIndex: layer.sticky,
    display: { default: "block", [shellQuery.toc]: "none" },
    height: 0,
  },
  bar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.s2,
    height: space.s10,
    paddingInlineStart: space.s3,
    paddingInlineEnd: space.s1,
    borderRadius: radius.xl,
    transitionProperty: "transform, opacity, visibility",
    transitionDuration: {
      default: duration.panel,
      "@media (prefers-reduced-motion: reduce)": "0s",
    },
    transitionTimingFunction: ease.spring,
  },
  concealed: {
    opacity: 0,
    visibility: "hidden",
    pointerEvents: "none",
    transform: `translateY(calc(-1 * ${space.s2}))`,
  },
  raised: { transform: `translateY(calc(-1 * ${shell.headerHeight}))` },
  crumbs: { minWidth: 0, overflow: "hidden" },
  list: { flexWrap: "nowrap", whiteSpace: "nowrap" },
  page: { overflow: "hidden", textOverflow: "ellipsis", fontWeight: 500 },
  trigger: { minWidth: 0, maxWidth: "14rem", color: color.mutedForeground },
  label: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  depth3: { paddingInlineStart: space.s5 },
  depth4: { paddingInlineStart: space.s8 },
})

const SCROLL_SLOP = 6

function usePageBarScroll(anchorRef: RefObject<HTMLDivElement | null>, headerCanHide: boolean) {
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const anchor = anchorRef.current
    if (!anchor) return

    let lastY = window.scrollY
    let frame = 0

    const update = () => {
      frame = 0
      const y = window.scrollY
      const active = anchor.offsetParent !== null
      const stuck =
        active && anchor.getBoundingClientRect().top <= parseFloat(getComputedStyle(anchor).top) + 1
      setShown(stuck)

      if (!stuck || !headerCanHide) {
        setHeaderHidden(false)
        lastY = y
        return
      }
      if (Math.abs(y - lastY) < SCROLL_SLOP) return
      setHeaderHidden(y > lastY)
      lastY = y
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
      setHeaderHidden(false)
    }
  }, [anchorRef, headerCanHide])

  return shown
}

export function DocsPageBar({
  group,
  title,
  toc,
}: {
  group?: string
  title: string
  toc: TOCItemType[]
}) {
  const anchorRef = useRef<HTMLDivElement>(null)
  const { isMobile, state } = useSidebar()
  const shown = usePageBarScroll(anchorRef, isMobile || state === "collapsed")
  const headerHidden = useHeaderHidden()

  return (
    <div ref={anchorRef} {...stylex.props(styles.anchor)}>
      <div
        data-slot="page-bar"
        aria-hidden={!shown}
        inert={!shown}
        {...stylex.props(
          states.popupSurface,
          styles.bar,
          headerHidden && styles.raised,
          !shown && styles.concealed,
        )}
      >
        <Breadcrumb xstyle={styles.crumbs}>
          <BreadcrumbList xstyle={styles.list}>
            {group && (
              <>
                <BreadcrumbItem>{group}</BreadcrumbItem>
                <BreadcrumbSeparator />
              </>
            )}
            <BreadcrumbItem xstyle={styles.crumbs}>
              <BreadcrumbPage xstyle={styles.page}>{title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        {toc.length > 0 && (
          <AnchorProvider toc={toc}>
            <SectionMenu toc={toc} />
          </AnchorProvider>
        )}
      </div>
    </div>
  )
}

function SectionMenu({ toc }: { toc: TOCItemType[] }) {
  const active = useActiveAnchor()
  const current = toc.find((item) => item.url === `#${active}`)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" size="sm" iconPosition="end" xstyle={styles.trigger} />}
      >
        <span {...stylex.props(styles.label)}>{current?.title ?? "On this page"}</span>
        <CaretDownIcon aria-hidden="true" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {toc.map((item) => (
          <DropdownMenuLinkItem
            key={item.url}
            href={item.url}
            closeOnClick
            xstyle={[item.depth === 3 && styles.depth3, item.depth >= 4 && styles.depth4]}
          >
            {item.title}
          </DropdownMenuLinkItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
