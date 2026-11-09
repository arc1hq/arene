import { useEffect } from "react"
import { Link, useRouterState } from "@tanstack/react-router"
import * as stylex from "@stylexjs/stylex"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  sidebarStyles,
  useSidebar,
} from "@ui/base/sidebar"
import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { color, leading, space, text } from "@ui/theme/tokens.stylex"
import { activeNavItem, navItems, siteConfig } from "@/config/site"
import { CarbonFace } from "@/components/carbon-face"
import { GrapheneLattice } from "@/components/graphene-lattice"
import { docGroups } from "@/lib/docs"
import { shell } from "@/styles/tokens.stylex"

const docsSections = docGroups().map(({ group, items }) => [group, items] as const)

const pageTheme = stylex.createTheme(color, { sidebar: color.background })

const styles = stylex.create({
  scope: { display: "contents" },
  panel: { top: { default: 0, [breakpoints.md]: shell.headerHeight } },
  sheetOnly: { display: { default: "flex", [breakpoints.md]: "none" } },
  sheetHeader: {
    position: "relative",
    overflow: "hidden",
    height: `calc(${shell.headerHeight} * 1.75)`,
    flexShrink: 0,
    justifyContent: "center",
    paddingInlineStart: space.s6,
    paddingInlineEnd: space.s6,
  },
  sheetLattice: {
    display: "block",
    maskImage:
      "radial-gradient(ellipse 42% 44% at 32% 50%, rgb(0 0 0 / 0.5), rgb(0 0 0 / 0.2) 55%, transparent)",
  },
  sheetMark: { position: "relative", display: "flex", width: "fit-content" },
  sheetMarkGlyph: { width: space.s10, height: space.s10 },
  content: { paddingBlock: space.s4, rowGap: space.s1 },
  label: {
    height: space.s7,
    paddingInline: space.s3,
    fontSize: text.xs,
    lineHeight: leading.xs,
    fontWeight: 500,
    color: color.mutedForeground,
  },
  group: { paddingBlockStart: space.s3 },
  menu: { rowGap: space.s0 },
  row: { paddingInline: space.s3 },
  rowIdle: {
    color: { default: color.mutedForeground, ":hover": color.foreground },
    backgroundColor: { default: null, ":hover": color.itemHighlightBg },
  },
})

export function DocsSidebar() {
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const { setOpenMobile } = useSidebar()
  const activeItem = activeNavItem(pathname)

  useEffect(() => setOpenMobile(false), [pathname, setOpenMobile])

  return (
    <div {...stylex.props(pageTheme, styles.scope)}>
      <Sidebar xstyle={styles.panel}>
        <SidebarHeader xstyle={[styles.sheetOnly, styles.sheetHeader]}>
          <GrapheneLattice xstyle={styles.sheetLattice} />
          <Link to="/" aria-label={`${siteConfig.name} home`} {...stylex.props(styles.sheetMark)}>
            <CarbonFace xstyle={styles.sheetMarkGlyph} />
          </Link>
        </SidebarHeader>

        <SidebarContent xstyle={styles.content} className="scroll-fade-y">
          <SidebarGroup xstyle={styles.sheetOnly}>
            <SidebarGroupContent>
              <SidebarMenu xstyle={styles.menu}>
                {navItems.map((item) => {
                  const active = item === activeItem
                  return (
                    <SidebarMenuItem key={item.label}>
                      <SidebarMenuButton
                        render={
                          item.splat ? (
                            <Link to="/docs/$" params={{ _splat: item.splat }} />
                          ) : (
                            <Link to={item.to ?? "/docs"} />
                          )
                        }
                        isActive={active}
                        xstyle={[styles.row, !active && styles.rowIdle]}
                      >
                        {item.label}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          {docsSections.map(([section, items]) => (
            <SidebarGroup key={section} xstyle={section ? styles.group : undefined}>
              {section && <SidebarGroupLabel xstyle={styles.label}>{section}</SidebarGroupLabel>}
              <SidebarGroupContent>
                <SidebarMenu xstyle={styles.menu}>
                  {items.map((doc) => {
                    const active = pathname.replace(/\/$/, "") === `/docs/${doc.slug}`
                    return (
                      <SidebarMenuItem key={doc.slug}>
                        <SidebarMenuButton
                          render={<Link to="/docs/$" params={{ _splat: doc.slug }} />}
                          isActive={active}
                          xstyle={[styles.row, !active && styles.rowIdle]}
                        >
                          <span {...stylex.props(sidebarStyles.truncate)}>{doc.title}</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    )
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </SidebarContent>
      </Sidebar>
    </div>
  )
}
