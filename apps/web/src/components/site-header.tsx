import { useRef } from "react"
import { Link } from "@tanstack/react-router"
import * as stylex from "@stylexjs/stylex"
import { clsx } from "clsx"
import { buttonStyles } from "@ui/base/button"
import { SidebarTrigger, useSidebar } from "@ui/base/sidebar"
import { HStack } from "@ui/base/stack"
import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { color, duration, ease, space } from "@ui/theme/tokens.stylex"
import { visibility } from "@ui/theme/visibility"
import GitHubIcon from "@icons/GitHubIcon"
import type { Vec } from "@/components/assembly/contract"
import { CarbonFace } from "@/components/carbon-face"
import { DocsSearch } from "@/components/docs-search"
import { NavItems } from "@/components/nav-items"
import { PaperPlane } from "@/components/paper-plane"
import { ThemeToggle } from "@/components/theme-toggle"
import { siteConfig } from "@/config/site"
import { useHeaderHidden } from "@/lib/header-hidden"
import { shell, shellLayer } from "@/styles/tokens.stylex"

const styles = stylex.create({
  header: {
    position: "fixed",
    insetInline: 0,
    top: 0,
    zIndex: shellLayer.header,
    height: shell.headerHeight,
    backgroundColor: `color-mix(in oklab, ${color.background} 80%, transparent)`,
    backdropFilter: "blur(4px)",
    borderBlockEndWidth: 1,
    borderBlockEndStyle: "solid",
    transitionProperty: "transform",
    transitionDuration: {
      default: duration.panel,
      "@media (prefers-reduced-motion: reduce)": "0s",
    },
    transitionTimingFunction: ease.spring,
  },
  hidden: { transform: "translateY(-100%)" },
  brand: {
    position: "relative",
    height: "100%",
    flexShrink: 0,
    paddingInlineStart: space.s6,
    paddingInlineEnd: space.s4,
  },
  brandRailed: {
    width: { default: null, [breakpoints.md]: shell.sidebarWidth },
    paddingInlineEnd: { default: space.s4, [breakpoints.md]: space.s3 },
    borderInlineEndWidth: { default: 0, [breakpoints.md]: 1 },
    borderInlineEndStyle: "solid",
  },
  brandCollapsed: { paddingInlineEnd: { default: space.s4, [breakpoints.md]: 0 } },
  barCollapsed: { paddingInlineStart: { default: space.s4, [breakpoints.md]: space.s2 } },
  home: { position: "relative", display: "flex" },
  lifted: { position: "relative" },
  triggerEnd: { marginInlineStart: { default: null, [breakpoints.md]: "auto" } },
  mark: { width: space.s6, height: space.s6 },
  githubIcon: { width: space.s4, height: space.s4 },
  bar: { height: "100%", minWidth: 0, flexGrow: 1, paddingInline: space.s4 },
  trailing: { marginInlineStart: "auto" },
})

const githubSx = stylex.props(
  buttonStyles.base,
  buttonStyles.variants.ghost,
  buttonStyles.sizes["icon-sm"],
)

export function SiteHeader() {
  const { state, isMobile, setPeeking } = useSidebar()
  const hidden = useHeaderHidden()
  const railed = state === "expanded"
  const peeks = !railed && !isMobile
  const mark = useRef<HTMLAnchorElement>(null)
  const plane = useRef<Vec | null>(null)
  const triggerLabel = isMobile ? "Open sidebar" : railed ? "Collapse sidebar" : "Expand sidebar"

  return (
    <header {...stylex.props(styles.header, hidden && styles.hidden)}>
      <HStack align="center" height="100%">
        <HStack
          render={<div />}
          data-slot="brand-cell"
          align="center"
          gap={2}
          xstyle={[styles.brand, railed ? styles.brandRailed : styles.brandCollapsed]}
          onPointerEnter={() => peeks && setPeeking(true)}
          onPointerLeave={() => peeks && setPeeking(false)}
        >
          <PaperPlane around={mark} watch={plane} />
          <Link ref={mark} to="/" aria-label="carbon home" {...stylex.props(styles.home)}>
            <CarbonFace interactive watch={plane} xstyle={styles.mark} />
          </Link>
          <SidebarTrigger
            aria-label={triggerLabel}
            xstyle={[styles.lifted, railed && styles.triggerEnd]}
          />
        </HStack>

        <HStack
          data-slot="header-bar"
          align="center"
          xstyle={[styles.bar, !railed && styles.barCollapsed]}
        >
          <HStack render={<nav />} align="center" gap={1} xstyle={visibility.flexFromMd}>
            <NavItems />
          </HStack>

          <HStack align="center" gap={0.5} xstyle={styles.trailing}>
            <DocsSearch />
            <ThemeToggle />
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              data-variant="ghost"
              {...githubSx}
              className={clsx("carbon-icons", githubSx.className)}
            >
              <GitHubIcon {...stylex.props(styles.githubIcon)} />
            </a>
          </HStack>
        </HStack>
      </HStack>
    </header>
  )
}
