import { useLayoutEffect, type CSSProperties } from "react"
import { createFileRoute, Outlet } from "@tanstack/react-router"
import * as stylex from "@stylexjs/stylex"
import { SidebarInset, SidebarProvider } from "@ui/base/sidebar"
import { space } from "@ui/theme/tokens.stylex"
import { DocsSidebar } from "@/components/docs-sidebar"
import { SiteHeader } from "@/components/site-header"
import { shell } from "@/styles/tokens.stylex"

const railWidth = { "--carbon-sidebar-width": "15rem" } as CSSProperties

const styles = stylex.create({
  inset: {
    minWidth: 0,
    overflowX: "clip",
    paddingTop: shell.headerHeight,
    containerType: "inline-size",
  },
  content: {
    position: "relative",
    width: "100%",
    minWidth: 0,
    maxWidth: "48rem",
    marginInline: "auto",
    paddingInline: space.s6,
    paddingBlockStart: space.s10,
    paddingBlockEnd: space.s24,
  },
})

export const Route = createFileRoute("/_shell")({ component: SiteShell })

function SiteShell() {
  useLayoutEffect(() => {
    document.documentElement.removeAttribute("data-sidebar-restore")
  }, [])

  return (
    <SidebarProvider style={railWidth}>
      <SiteHeader />
      <DocsSidebar />
      <SidebarInset xstyle={styles.inset}>
        <div {...stylex.props(styles.content)}>
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
